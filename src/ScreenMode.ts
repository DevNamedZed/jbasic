export interface ScreenModeInfo {
    width: number;
    height: number;
    colors: number;
    textColumns: number;
    textRows: number;
}

const ScreenMode: Readonly<Record<number, ScreenModeInfo>> = {
    0:  { width: 0,   height: 0,   colors: 16,  textColumns: 80, textRows: 25 },
    1:  { width: 320, height: 200, colors: 4,   textColumns: 40, textRows: 25 },
    2:  { width: 640, height: 200, colors: 2,   textColumns: 80, textRows: 25 },
    7:  { width: 320, height: 200, colors: 16,  textColumns: 40, textRows: 25 },
    9:  { width: 640, height: 350, colors: 16,  textColumns: 80, textRows: 25 },
    12: { width: 640, height: 480, colors: 16,  textColumns: 80, textRows: 25 },
    13: { width: 320, height: 200, colors: 256, textColumns: 40, textRows: 25 },
};

export default ScreenMode;
