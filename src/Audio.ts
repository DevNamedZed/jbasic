export default abstract class Audio {
    abstract play(frequency: number, duration: number): void;
    abstract beep(): void;
}
