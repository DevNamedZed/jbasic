import Audio from '../Audio';
import { parseMML, ticksToMs } from '../runtime/MMLParser';

export default class WebAudio extends Audio {
    private context: AudioContext;

    constructor() {
        super();
        this.context = new AudioContext();
    }

    play(frequency: number, duration: number): void {
        if (frequency <= 0) return;
        const osc = this.context.createOscillator();
        osc.type = 'square'; // QBasic uses square wave
        osc.frequency.value = frequency;
        osc.connect(this.context.destination);
        osc.start();
        osc.stop(this.context.currentTime + ticksToMs(duration) / 1000);
    }

    beep(): void {
        this.play(800, 2);
    }

    playMML(musicString: string): void {
        const notes = parseMML(musicString);
        let time = this.context.currentTime;

        for (const note of notes) {
            if (note.frequency > 0) {
                const osc = this.context.createOscillator();
                osc.type = 'square';
                osc.frequency.value = note.frequency;
                osc.connect(this.context.destination);
                osc.start(time);
                osc.stop(time + note.duration / 1000);
            }
            time += note.duration / 1000;
        }
    }
}
