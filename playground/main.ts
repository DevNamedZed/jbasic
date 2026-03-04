import JBasic, { ScriptError, RunResult, Debugger, DebugEvent } from '../src/JBasic';
import { ScriptErrorCode } from '../src/ScriptError';
import BrowserIO from './BrowserIO';
import CanvasScreen from '../src/browser/CanvasScreen';
import WebAudio from '../src/browser/WebAudio';
import EditorPanel from './EditorPanel';
import OutputPanel from './OutputPanel';
import ImmediateWindow from './ImmediateWindow';
import DebugPanel from './DebugPanel';
import examples, { getExamplesByCategory, CATEGORIES } from './examples';
import ThemeManager, { THEMES } from './themes/ThemeManager';
import TabBar from './TabBar';
import SymbolBrowser from './SymbolBrowser';
import ShareManager from './ShareManager';
import CommandRegistry from './CommandRegistry';
import KeyBindingManager from './KeyBindingManager';
import LayoutManager from './LayoutManager';
import Breadcrumbs from './Breadcrumbs';
import VirtualFileSystem from './VirtualFileSystem';
import ActivityBar from './ActivityBar';
import Sidebar from './Sidebar';
import FileExplorer from './FileExplorer';
import Settings from './Settings';
import SettingsPanel from './SettingsPanel';
import RetroKeyBar from './RetroKeyBar';
import RetroSubsDialog from './RetroSubsDialog';

class IDE {
    private editor: EditorPanel;
    private outputPanel: OutputPanel;
    private immediateWindow: ImmediateWindow;
    private debugPanel: DebugPanel;
    private runBtn: HTMLButtonElement;
    private stopBtn: HTMLButtonElement;
    private debugBtn: HTMLButtonElement;
    private continueBtn: HTMLButtonElement;
    private stepOverBtn: HTMLButtonElement;
    private stepIntoBtn: HTMLButtonElement;
    private stepOutBtn: HTMLButtonElement;
    private currentIO: BrowserIO | null = null;
    private currentJBasic: JBasic | null = null;
    private currentDebugger: Debugger | null = null;
    private running = false;
    private runStartTime = 0;
    private debugging = false;
    private canvasScreen: CanvasScreen;
    private webAudio: WebAudio;
    private graphicsCanvas: HTMLCanvasElement;
    private currentFileName: string = 'Untitled.bas';
    private themeManager: ThemeManager;
    private tabBar: TabBar;
    private symbolBrowser: SymbolBrowser;
    private commands: CommandRegistry;
    private keyBindings: KeyBindingManager;
    private layout: LayoutManager;
    private breadcrumbs: Breadcrumbs;
    private notificationTimer: ReturnType<typeof setTimeout> | null = null;
    private vfs: VirtualFileSystem;
    private activityBar: ActivityBar;
    private sidebar: Sidebar;
    private fileExplorer: FileExplorer;
    private settings: Settings;
    private settingsPanel: SettingsPanel;
    private retroKeyBar: RetroKeyBar;
    private retroSubsDialog: RetroSubsDialog;

    constructor() {
        // Theme manager
        this.themeManager = new ThemeManager();

        // Breadcrumbs
        const breadcrumbsEl = document.getElementById('breadcrumbs')!;
        this.breadcrumbs = new Breadcrumbs(breadcrumbsEl);

        // Editor
        const editorBody = document.getElementById('editor-body')!;
        this.editor = new EditorPanel(editorBody, (line, col) => {
            document.getElementById('status-cursor')!.textContent = `Ln ${line}, Col ${col}`;
            this.symbolBrowser.highlightAtLine(line);
            this.breadcrumbs.updateScope(this.editor.getValue(), line);
        }, this.themeManager.currentTheme);

        // Sync theme changes to editor
        this.themeManager.onChange((theme) => {
            this.editor.setTheme(theme);
        });

        // Tab bar
        const tabBarEl = document.getElementById('tab-bar')!;
        this.tabBar = new TabBar(
            tabBarEl,
            (tab) => {
                // Tab activated — load its content
                this.editor.setValue(tab.content);
                this.currentFileName = tab.name;
                this.updateEditorTitle(tab.name);
            },
            (tab) => {
                // Tab closing — confirm if dirty
                if (tab.dirty) {
                    return confirm(`"${tab.name}" has unsaved changes. Close anyway?`);
                }
                return true;
            }
        );
        this.tabBar.addTab('Untitled.bas', '');

        // Symbol browser
        const symbolEl = document.getElementById('symbol-browser')!;
        this.symbolBrowser = new SymbolBrowser(symbolEl, (line) => {
            this.editor.highlightCurrentLine(line);
            // Clear the highlight after a short delay so it doesn't look like debug
            setTimeout(() => this.editor.clearCurrentLine(), 1500);
        });
        this.symbolBrowser.show();

        // Output panel
        const outputBody = document.getElementById('output-body')!;
        this.outputPanel = new OutputPanel(outputBody);

        // Immediate window
        const immediateBody = document.getElementById('immediate-body')!;
        this.immediateWindow = new ImmediateWindow(immediateBody, (text, isError) => {
            if (isError) {
                this.outputPanel.showStatus(text, true);
            } else {
                this.outputPanel.appendText(text);
            }
        });

        // Debug panel
        const debugContainer = document.getElementById('debug-panel-container')!;
        this.debugPanel = new DebugPanel(debugContainer);

        // Graphics canvas and audio
        this.graphicsCanvas = document.getElementById('graphics-canvas') as HTMLCanvasElement;
        this.canvasScreen = new CanvasScreen(this.graphicsCanvas);
        this.webAudio = new WebAudio();

        // Toolbar action buttons
        this.runBtn = document.getElementById('run-btn') as HTMLButtonElement;
        this.stopBtn = document.getElementById('stop-btn') as HTMLButtonElement;
        this.debugBtn = document.getElementById('debug-btn') as HTMLButtonElement;
        this.continueBtn = document.getElementById('continue-btn') as HTMLButtonElement;
        this.stepOverBtn = document.getElementById('step-over-btn') as HTMLButtonElement;
        this.stepIntoBtn = document.getElementById('step-into-btn') as HTMLButtonElement;
        this.stepOutBtn = document.getElementById('step-out-btn') as HTMLButtonElement;

        // Command registry, keybindings, and layout
        this.commands = new CommandRegistry();
        this.keyBindings = new KeyBindingManager(this.commands);
        this.registerCommands();
        this.layout = new LayoutManager('resizer', 'editor-container', 'main-content');

        // Virtual File System
        this.vfs = new VirtualFileSystem();

        // Settings
        this.settings = new Settings();

        // Activity bar + sidebar
        const activityBarEl = document.getElementById('activity-bar')!;
        const sidebarEl = document.getElementById('sidebar')!;

        this.sidebar = new Sidebar(sidebarEl);
        this.activityBar = new ActivityBar(activityBarEl, (id) => {
            this.sidebar.showPanel(id);
        });

        // Explorer panel
        const explorerPanel = document.createElement('div');
        this.fileExplorer = new FileExplorer(explorerPanel, this.vfs, (path) => {
            this.openFileFromVFS(path);
        });
        this.sidebar.registerPanel('explorer', explorerPanel);

        // Outline panel — move symbol browser into sidebar
        const outlinePanel = document.createElement('div');
        const symbolContent = document.getElementById('symbol-browser')!;
        outlinePanel.appendChild(symbolContent);
        this.sidebar.registerPanel('outline', outlinePanel);

        // Settings panel
        const settingsContainer = document.createElement('div');
        this.settingsPanel = new SettingsPanel(settingsContainer, this.settings);
        this.sidebar.registerPanel('settings', settingsContainer);

        // Activity bar items
        this.activityBar.addItem({ id: 'explorer', icon: '\u{1F4C1}', title: 'Explorer' });
        this.activityBar.addItem({ id: 'outline', icon: '\u{1F50D}', title: 'Outline' });
        this.activityBar.addItem({ id: 'settings', icon: '\u2699', title: 'Settings' });

        // Retro components
        const retroKeyBarEl = document.getElementById('retro-key-bar')!;
        this.retroKeyBar = new RetroKeyBar(retroKeyBarEl, (cmd) => this.commands.execute(cmd));
        this.retroSubsDialog = new RetroSubsDialog((line) => {
            this.editor.highlightCurrentLine(line);
            setTimeout(() => this.editor.clearCurrentLine(), 1500);
        });

        // Apply retro mode if saved
        if (this.settings.get('retroMode')) {
            this.applyRetroMode(true);
        }

        // Wire settings changes
        this.settings.onChange((key, value) => {
            switch (key) {
                case 'fontSize':
                    this.editor.setFontSize(value);
                    break;
                case 'wordWrap':
                    if (value) this.editor.toggleWrap();
                    break;
                case 'minimap':
                    this.editor.toggleMinimap();
                    break;
                case 'theme':
                    this.themeManager.setTheme(value);
                    break;
                case 'retroMode':
                    this.applyRetroMode(value);
                    break;
            }
        });

        // Load VFS asynchronously
        this.vfs.load().then(() => {
            this.fileExplorer.render();
        });

        this.setupMenus();
        this.setupToolbar();
        this.setupKeyboard();
        this.loadInitialProgram();

        // Content change callback → update active tab + symbol browser
        this.editor.setContentChangeCallback(() => {
            const content = this.editor.getValue();
            const activeTab = this.tabBar.getActiveTab();
            if (activeTab) {
                this.tabBar.updateContent(activeTab.id, content);
            }
            this.symbolBrowser.scheduleUpdate(content);

            // Sync to VFS if tab has filePath
            if (activeTab?.filePath) {
                this.vfs.writeFile(activeTab.filePath, content);
            }

            // Detect EOL
            const eolEl = document.getElementById('status-eol');
            if (eolEl) {
                eolEl.textContent = content.includes('\r\n') ? 'CRLF' : 'LF';
            }
        });

        // Breakpoint toggle callback
        this.editor.setBreakpointToggleCallback((line, active) => {
            if (this.currentDebugger) {
                if (active) {
                    this.currentDebugger.setBreakpoint(line);
                } else {
                    this.currentDebugger.removeBreakpoint(line);
                }
            }
        });

        this.setRunStatus('Ready');
    }

    private closeMenus(): void {
        (document.activeElement as HTMLElement)?.blur();
        document.querySelectorAll('.menu-dropdown').forEach(d =>
            (d as HTMLElement).style.display = 'none'
        );
        setTimeout(() => {
            document.querySelectorAll('.menu-dropdown').forEach(d =>
                (d as HTMLElement).style.display = ''
            );
        }, 100);
    }

    private registerCommands(): void {
        this.commands.register({
            id: 'run', name: 'Run Program', shortcut: 'F5', category: 'run',
            execute: () => {
                if (this.debugging && this.currentDebugger?.isPaused) {
                    this.debugContinue();
                } else {
                    this.run();
                }
            },
        });
        this.commands.register({
            id: 'debug', name: 'Debug Program', shortcut: 'F8', category: 'run',
            execute: () => this.debug(),
        });
        this.commands.register({
            id: 'stop', name: 'Stop Program', shortcut: 'Escape', category: 'run',
            execute: () => {
                if (this.running) {
                    this.stop();
                } else if (document.fullscreenElement) {
                    document.exitFullscreen();
                }
            },
        });
        this.commands.register({
            id: 'step-over', name: 'Step Over', shortcut: 'F10', category: 'debug',
            execute: () => this.debugStepOver(),
            enabled: () => this.debugging,
        });
        this.commands.register({
            id: 'step-into', name: 'Step Into', shortcut: 'F11', category: 'debug',
            execute: () => {
                if (this.debugging) {
                    this.debugStepInto();
                } else {
                    this.toggleFullscreen();
                }
            },
        });
        this.commands.register({
            id: 'step-out', name: 'Step Out', shortcut: 'Shift+F11', category: 'debug',
            execute: () => this.debugStepOut(),
            enabled: () => this.debugging,
        });
        this.commands.register({
            id: 'new-file', name: 'New File', shortcut: 'Ctrl+N', category: 'file',
            execute: () => {
                this.tabBar.addTab('Untitled.bas', '');
                this.outputPanel.clear();
                this.editor.focus();
            },
        });
        this.commands.register({
            id: 'open-file', name: 'Open File...', shortcut: 'Ctrl+O', category: 'file',
            execute: () => this.openFile(),
        });
        this.commands.register({
            id: 'save-file', name: 'Save File...', shortcut: 'Ctrl+S', category: 'file',
            execute: () => this.saveFile(),
        });
        this.commands.register({
            id: 'cycle-tab', name: 'Next Tab', shortcut: 'Ctrl+Tab', category: 'view',
            execute: () => this.tabBar.cycleTab(1),
        });
        this.commands.register({
            id: 'cycle-tab-back', name: 'Previous Tab', shortcut: 'Ctrl+Shift+Tab', category: 'view',
            execute: () => this.tabBar.cycleTab(-1),
        });
        this.commands.register({
            id: 'go-to-line', name: 'Go to Line...', shortcut: 'Ctrl+G', category: 'edit',
            execute: () => this.showGoToLine(),
        });
        this.commands.register({
            id: 'word-wrap', name: 'Toggle Word Wrap', shortcut: 'Alt+Z', category: 'view',
            execute: () => this.editor.toggleWrap(),
        });
        this.commands.register({
            id: 'command-palette', name: 'Command Palette', shortcut: 'Ctrl+Shift+P', category: 'view',
            execute: () => this.showCommandPalette(),
        });
        this.commands.register({
            id: 'font-increase', name: 'Increase Font Size', shortcut: 'Ctrl+=', category: 'view',
            execute: () => this.editor.setFontSize(this.editor.getFontSize() + 1),
        });
        this.commands.register({
            id: 'font-decrease', name: 'Decrease Font Size', shortcut: 'Ctrl+-', category: 'view',
            execute: () => this.editor.setFontSize(this.editor.getFontSize() - 1),
        });
        this.commands.register({
            id: 'fullscreen', name: 'Toggle Fullscreen', shortcut: 'F11', category: 'view',
            execute: () => this.toggleFullscreen(),
        });
        this.commands.register({
            id: 'toggle-outline', name: 'Toggle Outline', category: 'view',
            execute: () => {
                if (this.sidebar.getActivePanel() === 'outline') {
                    this.activityBar.setActive(null);
                    this.sidebar.showPanel(null);
                } else {
                    this.activityBar.setActive('outline');
                    this.sidebar.showPanel('outline');
                }
            },
        });
        this.commands.register({
            id: 'toggle-comment', name: 'Toggle Comment', shortcut: 'Ctrl+/', category: 'edit',
            execute: () => this.editor.toggleComment(),
        });
        this.commands.register({
            id: 'toggle-minimap', name: 'Toggle Minimap', category: 'view',
            execute: () => this.editor.toggleMinimap(),
        });
        this.commands.register({
            id: 'save-all', name: 'Save All', shortcut: 'Ctrl+Shift+S', category: 'file',
            execute: () => {
                // Write all tabs with filePaths to VFS
                for (const tab of this.tabBar.getTabs()) {
                    if (tab.filePath) {
                        this.vfs.writeFile(tab.filePath, tab.content);
                        this.tabBar.markClean(tab.id);
                    }
                }
                this.showNotification('All files saved');
            },
        });
        this.commands.register({
            id: 'toggle-sidebar', name: 'Toggle Sidebar', shortcut: 'Ctrl+B', category: 'view',
            execute: () => {
                if (this.sidebar.isVisible()) {
                    this.activityBar.setActive(null);
                    this.sidebar.showPanel(null);
                } else {
                    const id = 'explorer';
                    this.activityBar.setActive(id);
                    this.sidebar.showPanel(id);
                }
            },
        });
        this.commands.register({
            id: 'toggle-explorer', name: 'Show Explorer', category: 'view',
            execute: () => {
                this.activityBar.setActive('explorer');
                this.sidebar.showPanel('explorer');
            },
        });
        this.commands.register({
            id: 'show-settings', name: 'Open Settings', category: 'view',
            execute: () => {
                this.activityBar.setActive('settings');
                this.sidebar.showPanel('settings');
            },
        });

        // Retro mode commands
        this.commands.register({
            id: 'toggle-retro', name: 'Toggle Retro Mode', category: 'view',
            execute: () => {
                this.settings.set('retroMode', !this.settings.get('retroMode'));
            },
        });
        this.commands.register({
            id: 'retro-subs', name: 'SUBs Dialog', shortcut: 'F2', category: 'retro',
            execute: () => {
                if (this.settings.get('retroMode')) {
                    this.retroSubsDialog.open(this.editor.getValue());
                }
            },
        });
        this.commands.register({
            id: 'retro-output-toggle', name: 'Toggle Output Screen', shortcut: 'F4', category: 'retro',
            execute: () => {
                if (this.settings.get('retroMode')) {
                    document.body.classList.toggle('retro-output-full');
                }
            },
        });
        this.commands.register({
            id: 'toggle-breakpoint', name: 'Toggle Breakpoint', shortcut: 'F9', category: 'debug',
            execute: () => this.editor.toggleBreakpointAtCursor(),
        });

        // Theme commands
        for (const theme of THEMES) {
            this.commands.register({
                id: `theme-${theme.id}`, name: `Theme: ${theme.name}`, category: 'theme',
                execute: () => this.themeManager.setTheme(theme.id),
            });
        }

        // Set up keybindings
        this.keyBindings.bind('f5', 'run');
        this.keyBindings.bind('f8', 'debug');
        this.keyBindings.bind('escape', 'stop');
        this.keyBindings.bind('f10', 'step-over');
        this.keyBindings.bind('shift+f11', 'step-out');
        this.keyBindings.bind('f11', 'step-into');
        this.keyBindings.bind('ctrl+n', 'new-file');
        this.keyBindings.bind('ctrl+o', 'open-file');
        this.keyBindings.bind('ctrl+s', 'save-file');
        this.keyBindings.bind('ctrl+tab', 'cycle-tab');
        this.keyBindings.bind('ctrl+shift+tab', 'cycle-tab-back');
        this.keyBindings.bind('ctrl+g', 'go-to-line');
        this.keyBindings.bind('alt+z', 'word-wrap');
        this.keyBindings.bind('ctrl+shift+p', 'command-palette');
        this.keyBindings.bind('ctrl+=', 'font-increase');
        this.keyBindings.bind('ctrl+-', 'font-decrease');
        this.keyBindings.bind('ctrl+shift+s', 'save-all');
        this.keyBindings.bind('ctrl+b', 'toggle-sidebar');
        this.keyBindings.bind('f2', 'retro-subs');
        this.keyBindings.bind('f4', 'retro-output-toggle');
        this.keyBindings.bind('f9', 'toggle-breakpoint');
    }

    private setupMenus(): void {
        // Populate View dropdown menu
        const themeDropdown = document.getElementById('theme-dropdown')!;

        // Outline toggle
        const outlineBtn = document.createElement('button');
        outlineBtn.className = 'menu-item';
        outlineBtn.textContent = '\u2713 Outline';
        outlineBtn.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('toggle-outline');
            outlineBtn.textContent = (this.sidebar.getActivePanel() === 'outline' ? '\u2713 ' : '  ') + 'Outline';
        });
        themeDropdown.appendChild(outlineBtn);

        // Explorer toggle
        const explorerBtn = document.createElement('button');
        explorerBtn.className = 'menu-item';
        explorerBtn.innerHTML = '<span class="menu-key">Ctrl+B</span>Explorer';
        explorerBtn.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('toggle-sidebar');
        });
        themeDropdown.appendChild(explorerBtn);

        // Minimap toggle
        const minimapBtn = document.createElement('button');
        minimapBtn.className = 'menu-item';
        minimapBtn.textContent = '\u2713 Minimap';
        minimapBtn.addEventListener('click', () => {
            this.closeMenus();
            const vis = this.editor.toggleMinimap();
            minimapBtn.textContent = (vis ? '\u2713 ' : '  ') + 'Minimap';
        });
        themeDropdown.appendChild(minimapBtn);

        // Retro Mode toggle
        const retroBtn = document.createElement('button');
        retroBtn.className = 'menu-item';
        retroBtn.textContent = (this.settings.get('retroMode') ? '\u2713 ' : '  ') + 'Retro Mode';
        retroBtn.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('toggle-retro');
            retroBtn.textContent = (this.settings.get('retroMode') ? '\u2713 ' : '  ') + 'Retro Mode';
        });
        themeDropdown.appendChild(retroBtn);

        // Separator
        const sep = document.createElement('div');
        sep.style.borderTop = '1px solid #888';
        sep.style.margin = '2px 0';
        themeDropdown.appendChild(sep);

        // Theme options
        for (const theme of THEMES) {
            const btn = document.createElement('button');
            btn.className = 'menu-item theme-menu-item';
            btn.textContent = theme.name;
            if (theme.id === this.themeManager.currentTheme.id) {
                btn.textContent = '\u2713 ' + theme.name;
            }
            btn.addEventListener('click', () => {
                this.closeMenus();
                this.themeManager.setTheme(theme.id);
                // Update checkmarks
                const items = themeDropdown.querySelectorAll('.theme-menu-item');
                items.forEach((item, i) => {
                    if (THEMES[i]) item.textContent = THEMES[i].name;
                });
                btn.textContent = '\u2713 ' + theme.name;
            });
            themeDropdown.appendChild(btn);
        }

        // Populate examples dropdown menu with categories
        const dropdown = document.getElementById('examples-dropdown')!;
        const grouped = getExamplesByCategory();
        let firstCategory = true;
        for (const cat of CATEGORIES) {
            const items = grouped.get(cat);
            if (!items || items.length === 0) continue;

            // Separator between categories (except first)
            if (!firstCategory) {
                const sep2 = document.createElement('div');
                sep2.className = 'menu-separator';
                dropdown.appendChild(sep2);
            }
            firstCategory = false;

            // Category header
            const header = document.createElement('div');
            header.className = 'menu-category';
            header.textContent = cat;
            dropdown.appendChild(header);

            for (const ex of items) {
                const btn = document.createElement('button');
                btn.className = 'menu-item example-item';
                btn.title = ex.description;

                const nameSpan = document.createElement('span');
                nameSpan.className = 'example-name';
                nameSpan.textContent = ex.name;

                const badge = document.createElement('span');
                badge.className = 'example-difficulty example-difficulty-' + ex.difficulty;
                badge.textContent = ex.difficulty === 'beginner' ? 'B' : ex.difficulty === 'intermediate' ? 'I' : 'A';

                btn.appendChild(nameSpan);
                btn.appendChild(badge);

                btn.addEventListener('click', () => {
                    this.closeMenus();
                    this.tabBar.addTab(ex.name, ex.code);
                });
                dropdown.appendChild(btn);
            }
        }

        // File > New
        document.getElementById('new-btn')!.addEventListener('click', () => {
            this.closeMenus();
            this.tabBar.addTab('Untitled.bas', '');
            this.outputPanel.clear();
            this.editor.focus();
        });

        // File > Open
        document.getElementById('open-btn')!.addEventListener('click', () => { this.closeMenus(); this.openFile(); });

        // File > Save
        document.getElementById('save-btn')!.addEventListener('click', () => { this.closeMenus(); this.saveFile(); });

        // File > Share (add dynamically)
        const fileDropdown = document.getElementById('new-btn')!.parentElement!;
        const shareBtn = document.createElement('button');
        shareBtn.className = 'menu-item';
        shareBtn.innerHTML = '<span class="menu-key"></span>Share Link...';
        shareBtn.addEventListener('click', async () => {
            this.closeMenus();
            const source = this.editor.getValue().trim();
            if (!source) return;
            const url = ShareManager.createShareUrl(source);
            const copied = await ShareManager.copyToClipboard(url);
            if (copied) {
                this.showNotification('Link copied to clipboard!');
            }
        });
        fileDropdown.appendChild(shareBtn);

        // Run menu items (mirror toolbar buttons)
        document.getElementById('run-btn-menu')!.addEventListener('click', () => { this.closeMenus(); this.run(); });
        document.getElementById('debug-btn-menu')!.addEventListener('click', () => { this.closeMenus(); this.debug(); });
        document.getElementById('stop-btn-menu')!.addEventListener('click', () => { this.closeMenus(); this.stop(); });

        // Clear output button
        document.getElementById('clear-output-btn')!.addEventListener('click', () => {
            this.outputPanel.clear();
        });

        // Retro menu items
        this.wireRetroMenus();
    }

    private setupToolbar(): void {
        this.runBtn.addEventListener('click', () => this.run());
        this.stopBtn.addEventListener('click', () => this.stop());
        this.debugBtn.addEventListener('click', () => this.debug());
        this.continueBtn.addEventListener('click', () => this.debugContinue());
        this.stepOverBtn.addEventListener('click', () => this.debugStepOver());
        this.stepIntoBtn.addEventListener('click', () => this.debugStepInto());
        this.stepOutBtn.addEventListener('click', () => this.debugStepOut());
        document.getElementById('fullscreen-btn')!.addEventListener('click', () => this.toggleFullscreen());
    }

    private setupKeyboard(): void {
        document.addEventListener('keydown', (e) => {
            // Try command keybindings first
            if (this.keyBindings.handle(e)) return;

            // Forward key presses to INKEY$ queue while running
            if (this.running && this.currentIO) {
                e.preventDefault();
                if (e.key.length === 1) {
                    this.currentIO.pushKey(e.key);
                } else {
                    const keyMap: Record<string, string> = {
                        'ArrowUp': '\x00H', 'ArrowDown': '\x00P',
                        'ArrowLeft': '\x00K', 'ArrowRight': '\x00M',
                        'Home': '\x00G', 'End': '\x00O',
                        'PageUp': '\x00I', 'PageDown': '\x00Q',
                        'Insert': '\x00R', 'Delete': '\x00S',
                        'Enter': '\r', 'Backspace': '\b', 'Tab': '\t',
                    };
                    const mapped = keyMap[e.key];
                    if (mapped) this.currentIO.pushKey(mapped);
                }
            }
        });
    }

    // Layout management now handled by LayoutManager

    private loadInitialProgram(): void {
        // Check for shared code in URL first
        const shared = ShareManager.getSharedCode();
        if (shared) {
            const tab = this.tabBar.getActiveTab();
            if (tab) {
                this.tabBar.setName(tab.id, 'Shared.bas');
                this.tabBar.updateContent(tab.id, shared);
                this.tabBar.markClean(tab.id);
            }
            this.editor.setValue(shared);
            this.updateEditorTitle('Shared.bas');
            this.symbolBrowser.updateSymbols(shared);
            // Clear the hash to avoid reloading on refresh
            history.replaceState(null, '', window.location.pathname);
            return;
        }

        const loaded = this.editor.loadFromStorage();
        if (loaded) {
            const tab = this.tabBar.getActiveTab();
            if (tab) {
                this.tabBar.updateContent(tab.id, this.editor.getValue());
                this.tabBar.markClean(tab.id);
            }
            this.symbolBrowser.updateSymbols(this.editor.getValue());
        } else {
            const tab = this.tabBar.getActiveTab();
            if (tab) {
                this.tabBar.setName(tab.id, examples[0].name);
                this.tabBar.updateContent(tab.id, examples[0].code);
                this.tabBar.markClean(tab.id);
            }
            this.editor.setValue(examples[0].code);
            this.updateEditorTitle(examples[0].name);
            this.symbolBrowser.updateSymbols(examples[0].code);
        }
    }

    private updateEditorTitle(name: string): void {
        const el = document.getElementById('editor-title');
        if (el) el.textContent = name;
        this.breadcrumbs.setFileName(name);
    }

    private openFileFromVFS(path: string): void {
        // Check if already open in a tab
        const tabs = this.tabBar.getTabs();
        for (const tab of tabs) {
            if (tab.filePath === path) {
                this.tabBar.setActiveTab(tab.id);
                return;
            }
        }
        // Open new tab
        const content = this.vfs.readFile(path) || '';
        const name = path.split('/').pop() || path;
        this.tabBar.addTab(name, content, true, path);
    }

    private showNotification(msg: string, durationMs: number = 3000): void {
        const el = document.getElementById('status-notification');
        if (!el) return;
        el.textContent = msg;
        el.style.opacity = '1';
        if (this.notificationTimer) clearTimeout(this.notificationTimer);
        this.notificationTimer = setTimeout(() => {
            el.style.opacity = '0';
            setTimeout(() => { el.textContent = ''; }, 300);
        }, durationMs);
    }

    private async run(): Promise<void> {
        if (this.running) return;

        const source = this.editor.getValue().trim();
        if (!source) return;

        this.running = true;
        this.runStartTime = Date.now();
        document.body.classList.add('running');
        this.runBtn.disabled = true;
        this.stopBtn.disabled = false;
        this.setRunStatus('Running...');
        this.outputPanel.appendRunSeparator(this.currentFileName);
        this.editor.clearErrorLine();

        this.graphicsCanvas.style.display = 'none';

        const io = new BrowserIO(
            (text) => this.outputPanel.appendText(text),
            (prompt) => this.outputPanel.promptInput(prompt),
            () => this.outputPanel.clear(),
            this.canvasScreen,
            this.webAudio,
            (mode) => {
                this.graphicsCanvas.style.display = 'block';
                document.getElementById('status-mode')!.textContent = `SCREEN ${mode}`;
            }
        );
        this.currentIO = io;

        const jbasic = new JBasic(io);
        // Load VFS files into JBasic virtual filesystem
        for (const entry of this.vfs.getAllFiles()) {
            jbasic.setVirtualFile(entry.path, entry.content);
        }
        this.currentJBasic = jbasic;
        const result = await jbasic.run(source);

        if (result.hasErrors) {
            const err = result.firstError!;
            if (err.code !== ScriptErrorCode.Interrupted) {
                this.outputPanel.showStatus('\n' + err.toString(), true);
                if (err.line > 0) {
                    this.editor.highlightErrorLine(err.line);
                }
            }
        } else if (this.running) {
            this.outputPanel.showStatus('\n--- Program finished ---');
        }

        const elapsed = ((Date.now() - this.runStartTime) / 1000).toFixed(2);
        this.running = false;
        document.body.classList.remove('running');
        this.currentIO = null;
        this.currentJBasic = null;
        this.runBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.setRunStatus(`Ready | Finished in ${elapsed}s`);
        this.graphicsCanvas.style.display = 'none';
        document.getElementById('status-mode')!.textContent = 'SCREEN 0';
    }

    private stop(): void {
        if (!this.running) return;
        if (this.currentIO) {
            this.currentIO.stop();
        }
        // Cancel the interpreter's execution loop (handles tight compute loops with no I/O)
        if (this.currentJBasic) {
            this.currentJBasic.cancel();
        }
        this.outputPanel.cancelInput();
        this.outputPanel.showStatus('\n--- Program stopped ---');
        this.running = false;
        document.body.classList.remove('running');
        this.runBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.setRunStatus('Ready');
        this.graphicsCanvas.style.display = 'none';
    }

    private async debug(): Promise<void> {
        if (this.running) return;

        const source = this.editor.getValue().trim();
        if (!source) return;

        this.running = true;
        this.debugging = true;
        document.body.classList.add('running');
        document.body.classList.add('debugging');
        this.runBtn.disabled = true;
        this.debugBtn.disabled = true;
        this.stopBtn.disabled = false;
        this.setRunStatus('Debugging...');
        this.outputPanel.clear();
        this.editor.clearErrorLine();
        this.editor.setReadOnly(true);

        this.graphicsCanvas.style.display = 'none';

        const io = new BrowserIO(
            (text) => this.outputPanel.appendText(text),
            (prompt) => this.outputPanel.promptInput(prompt),
            () => this.outputPanel.clear(),
            this.canvasScreen,
            this.webAudio,
            (mode) => {
                this.graphicsCanvas.style.display = 'block';
                document.getElementById('status-mode')!.textContent = `SCREEN ${mode}`;
            }
        );
        this.currentIO = io;

        const dbg = new Debugger((event: DebugEvent) => {
            this.onDebugEvent(event);
        });
        this.currentDebugger = dbg;
        this.immediateWindow.setDebugger(dbg);
        this.debugPanel.setDebugger(dbg);

        // Copy editor breakpoints to debugger
        for (const bp of this.editor.getBreakpoints()) {
            dbg.setBreakpoint(bp);
        }

        // If no breakpoints, step into first statement
        if (this.editor.getBreakpoints().length === 0) {
            dbg.stepInto();
        }

        const jbasic = new JBasic(io, dbg);
        this.currentJBasic = jbasic;
        const result = await jbasic.run(source);

        if (result.hasErrors) {
            const err = result.firstError!;
            if (err.code !== ScriptErrorCode.Interrupted) {
                this.outputPanel.showStatus('\n' + err.toString(), true);
                if (err.line > 0) {
                    this.editor.highlightErrorLine(err.line);
                }
            }
        } else if (this.running) {
            this.outputPanel.showStatus('\n--- Program finished ---');
        }

        this.endDebug();
    }

    private onDebugEvent(event: DebugEvent): void {
        switch (event.type) {
            case 'paused':
                this.debugPanel.show();
                this.debugPanel.update(event.state);
                this.editor.highlightCurrentLine(event.state.line);
                this.setRunStatus(`Paused: Line ${event.state.line}`);
                this.enableStepButtons(true);
                this.immediateWindow.updateContextLabel();
                this.retroKeyBar.setDebugMode(true);
                break;
            case 'resumed':
                this.editor.clearCurrentLine();
                this.setRunStatus('Debugging...');
                this.enableStepButtons(false);
                this.immediateWindow.updateContextLabel();
                break;
            case 'ended':
                this.debugPanel.clear();
                break;
            case 'error':
                if (event.error) {
                    this.outputPanel.showStatus('\n' + event.error, true);
                }
                break;
        }
    }

    private enableStepButtons(enabled: boolean): void {
        this.continueBtn.disabled = !enabled;
        this.stepOverBtn.disabled = !enabled;
        this.stepIntoBtn.disabled = !enabled;
        this.stepOutBtn.disabled = !enabled;
    }

    private endDebug(): void {
        this.running = false;
        this.debugging = false;
        this.currentDebugger = null;
        this.immediateWindow.setDebugger(null);
        this.debugPanel.setDebugger(null);
        this.currentIO = null;
        this.currentJBasic = null;
        document.body.classList.remove('running');
        document.body.classList.remove('debugging');
        this.runBtn.disabled = false;
        this.debugBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.enableStepButtons(false);
        this.editor.clearCurrentLine();
        this.editor.setReadOnly(false);
        this.debugPanel.hide();
        this.setRunStatus('Ready');
        this.graphicsCanvas.style.display = 'none';
        document.getElementById('status-mode')!.textContent = 'SCREEN 0';
        this.retroKeyBar.setDebugMode(false);
    }

    private debugContinue(): void {
        if (this.currentDebugger?.isPaused) {
            this.currentDebugger.continue();
        }
    }

    private debugStepOver(): void {
        if (this.currentDebugger?.isPaused) {
            this.currentDebugger.stepOver();
        }
    }

    private debugStepInto(): void {
        if (this.currentDebugger?.isPaused) {
            this.currentDebugger.stepInto();
        }
    }

    private debugStepOut(): void {
        if (this.currentDebugger?.isPaused) {
            this.currentDebugger.stepOut();
        }
    }

    private toggleFullscreen(): void {
        const outputSide = document.getElementById('output-side')!;
        if (!document.fullscreenElement) {
            outputSide.requestFullscreen().catch(() => {});
        } else {
            document.exitFullscreen();
        }
    }

    private setRunStatus(status: string): void {
        document.getElementById('status-run')!.textContent = status;
    }

    private openFile(): void {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.bas,.BAS,.txt,.TXT';
        input.addEventListener('change', () => {
            const file = input.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                const text = reader.result as string;
                this.tabBar.addTab(file.name, text);
            };
            reader.readAsText(file);
        });
        input.click();
    }

    private saveFile(): void {
        const source = this.editor.getValue();
        const activeTab = this.tabBar.getActiveTab();
        const fileName = activeTab?.name || this.currentFileName;
        const blob = new Blob([source], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(url);
        if (activeTab) {
            this.tabBar.markClean(activeTab.id);
        }
    }

    private showGoToLine(): void {
        this.dismissOverlay();
        const overlay = document.createElement('div');
        overlay.className = 'dialog-overlay';
        overlay.id = 'dialog-overlay';

        const dialog = document.createElement('div');
        dialog.className = 'dialog-box';

        const label = document.createElement('label');
        label.textContent = `Go to Line (1–${this.editor.getLineCount()}):`;
        label.className = 'dialog-label';

        const input = document.createElement('input');
        input.type = 'number';
        input.className = 'dialog-input';
        input.min = '1';
        input.max = String(this.editor.getLineCount());
        input.placeholder = 'Line number';

        const go = () => {
            const n = parseInt(input.value);
            this.dismissOverlay();
            if (n >= 1) this.editor.goToLine(n);
        };

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') go();
            if (e.key === 'Escape') this.dismissOverlay();
        });

        dialog.appendChild(label);
        dialog.appendChild(input);
        overlay.appendChild(dialog);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) this.dismissOverlay();
        });
        document.body.appendChild(overlay);
        input.focus();
    }

    private showCommandPalette(): void {
        this.dismissOverlay();
        // Build command list from registry
        const commands = this.commands.getAll().map(cmd => ({
            name: cmd.name,
            shortcut: cmd.shortcut || '',
            action: cmd.execute,
        }));

        const overlay = document.createElement('div');
        overlay.className = 'dialog-overlay';
        overlay.id = 'dialog-overlay';

        const palette = document.createElement('div');
        palette.className = 'command-palette';

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'command-palette-input';
        input.placeholder = 'Type a command...';
        palette.appendChild(input);

        const list = document.createElement('div');
        list.className = 'command-palette-list';
        palette.appendChild(list);

        let selectedIdx = 0;
        let filtered = [...commands];

        const render = () => {
            list.innerHTML = '';
            filtered.forEach((cmd, i) => {
                const row = document.createElement('div');
                row.className = 'command-palette-item' + (i === selectedIdx ? ' selected' : '');
                const nameSpan = document.createElement('span');
                nameSpan.textContent = cmd.name;
                row.appendChild(nameSpan);
                if (cmd.shortcut) {
                    const keySpan = document.createElement('span');
                    keySpan.className = 'command-palette-key';
                    keySpan.textContent = cmd.shortcut;
                    row.appendChild(keySpan);
                }
                row.addEventListener('click', () => {
                    this.dismissOverlay();
                    cmd.action();
                });
                list.appendChild(row);
            });
        };

        input.addEventListener('input', () => {
            const q = input.value.toLowerCase();
            filtered = commands.filter(c => c.name.toLowerCase().includes(q));
            selectedIdx = 0;
            render();
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                selectedIdx = Math.min(selectedIdx + 1, filtered.length - 1);
                render();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                selectedIdx = Math.max(selectedIdx - 1, 0);
                render();
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filtered[selectedIdx]) {
                    this.dismissOverlay();
                    filtered[selectedIdx].action();
                }
            } else if (e.key === 'Escape') {
                this.dismissOverlay();
            }
        });

        overlay.appendChild(palette);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) this.dismissOverlay();
        });
        document.body.appendChild(overlay);
        input.focus();
        render();
    }

    private dismissOverlay(): void {
        const existing = document.getElementById('dialog-overlay');
        if (existing) existing.remove();
    }

    private wireRetroMenus(): void {
        // Edit menu
        document.getElementById('retro-undo')?.addEventListener('click', () => {
            this.closeMenus();
            document.execCommand('undo');
        });
        document.getElementById('retro-cut')?.addEventListener('click', () => {
            this.closeMenus();
            document.execCommand('cut');
        });
        document.getElementById('retro-copy')?.addEventListener('click', () => {
            this.closeMenus();
            document.execCommand('copy');
        });
        document.getElementById('retro-paste')?.addEventListener('click', () => {
            this.closeMenus();
            document.execCommand('paste');
        });
        document.getElementById('retro-new-sub')?.addEventListener('click', () => {
            this.closeMenus();
            this.editor.insertAtCursor('\nSUB NewSub\n\nEND SUB\n');
        });
        document.getElementById('retro-new-func')?.addEventListener('click', () => {
            this.closeMenus();
            this.editor.insertAtCursor('\nFUNCTION NewFunc\n\nEND FUNCTION\n');
        });

        // Search menu
        document.getElementById('retro-find')?.addEventListener('click', () => {
            this.closeMenus();
            this.editor.openSearch();
        });
        document.getElementById('retro-repeat-find')?.addEventListener('click', () => {
            this.closeMenus();
            this.editor.findNext();
        });
        document.getElementById('retro-replace')?.addEventListener('click', () => {
            this.closeMenus();
            this.editor.openReplace();
        });

        // Debug menu
        document.getElementById('retro-step')?.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('step-over');
        });
        document.getElementById('retro-proc-step')?.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('debug');
        });
        document.getElementById('retro-toggle-bp')?.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('toggle-breakpoint');
        });
        document.getElementById('retro-clear-bp')?.addEventListener('click', () => {
            this.closeMenus();
            this.editor.clearAllBreakpoints();
        });

        // Options menu
        document.getElementById('retro-settings')?.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('show-settings');
        });

        // Help menu
        document.getElementById('retro-about')?.addEventListener('click', () => {
            this.closeMenus();
            this.showNotification('jbasic IDE — QBasic interpreter in TypeScript');
        });
        document.getElementById('retro-shortcuts')?.addEventListener('click', () => {
            this.closeMenus();
            this.commands.execute('command-palette');
        });
    }

    private applyRetroMode(active: boolean): void {
        document.body.classList.toggle('retro-mode', active);
        // Exit output-full when leaving retro mode
        if (!active) {
            document.body.classList.remove('retro-output-full');
        }
        // Optionally force qbasic theme for authentic look
        if (active && this.themeManager.currentTheme.id !== 'qbasic') {
            this.themeManager.setTheme('qbasic');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new IDE();
});
