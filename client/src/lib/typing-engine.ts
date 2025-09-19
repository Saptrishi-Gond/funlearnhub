export interface TypingState {
  currentIndex: number;
  correctCharacters: number;
  incorrectCharacters: number;
  errors: number;
  isCompleted: boolean;
  startTime: number | null;
  userInput: string;
  lastKeystroke: number;
}

export interface CharacterState {
  char: string;
  status: 'pending' | 'correct' | 'incorrect' | 'current';
  isVisible: boolean;
}

export class TypingEngine {
  private text: string;
  private state: TypingState;
  private characterStates: CharacterState[];
  private onStateChange?: (state: TypingState) => void;
  private onCharacterChange?: (states: CharacterState[]) => void;

  constructor(text: string) {
    this.text = text;
    this.state = {
      currentIndex: 0,
      correctCharacters: 0,
      incorrectCharacters: 0,
      errors: 0,
      isCompleted: false,
      startTime: null,
      userInput: '',
      lastKeystroke: Date.now()
    };
    this.characterStates = this.initializeCharacterStates();
  }

  private initializeCharacterStates(): CharacterState[] {
    return this.text.split('').map((char, index) => ({
      char,
      status: index === 0 ? 'current' : 'pending',
      isVisible: true
    }));
  }

  setOnStateChange(callback: (state: TypingState) => void): void {
    this.onStateChange = callback;
  }

  setOnCharacterChange(callback: (states: CharacterState[]) => void): void {
    this.onCharacterChange = callback;
  }

  private updateState(): void {
    this.onStateChange?.(this.state);
    this.onCharacterChange?.(this.characterStates);
  }

  processKeypress(key: string): boolean {
    // Start timer on first keypress
    if (this.state.startTime === null) {
      this.state.startTime = Date.now();
    }

    this.state.lastKeystroke = Date.now();

    // Handle backspace
    if (key === 'Backspace') {
      return this.handleBackspace();
    }

    // Skip modifier keys
    if (key.length > 1 && !['Enter', 'Tab', ' '].includes(key)) {
      return false;
    }

    // Convert Enter to newline
    if (key === 'Enter') {
      key = '\n';
    }

    // Convert Tab to actual tab character
    if (key === 'Tab') {
      key = '\t';
    }

    const expectedChar = this.text[this.state.currentIndex];
    const isCorrect = key === expectedChar;

    // Update character state
    this.characterStates[this.state.currentIndex].status = isCorrect ? 'correct' : 'incorrect';

    // Update user input
    this.state.userInput += key;

    if (isCorrect) {
      this.state.correctCharacters++;
    } else {
      this.state.incorrectCharacters++;
      this.state.errors++;
    }

    // Move to next character
    this.state.currentIndex++;

    // Update current character indicator
    if (this.state.currentIndex < this.text.length) {
      this.characterStates[this.state.currentIndex].status = 'current';
    } else {
      // Completed
      this.state.isCompleted = true;
    }

    this.updateState();
    return isCorrect;
  }

  private handleBackspace(): boolean {
    if (this.state.currentIndex === 0) {
      return false;
    }

    // Move back one character
    this.state.currentIndex--;

    // Remove last character from user input
    this.state.userInput = this.state.userInput.slice(0, -1);

    // Get the previous character state
    const prevCharState = this.characterStates[this.state.currentIndex];
    
    // Adjust counters based on what was removed
    if (prevCharState.status === 'correct') {
      this.state.correctCharacters--;
    } else if (prevCharState.status === 'incorrect') {
      this.state.incorrectCharacters--;
    }

    // Reset the character states
    prevCharState.status = 'current';
    
    // Reset any character after current to pending
    for (let i = this.state.currentIndex + 1; i < this.characterStates.length; i++) {
      this.characterStates[i].status = 'pending';
    }

    this.state.isCompleted = false;
    this.updateState();
    return true;
  }

  reset(): void {
    this.state = {
      currentIndex: 0,
      correctCharacters: 0,
      incorrectCharacters: 0,
      errors: 0,
      isCompleted: false,
      startTime: null,
      userInput: '',
      lastKeystroke: Date.now()
    };
    this.characterStates = this.initializeCharacterStates();
    this.updateState();
  }

  getCurrentChar(): string | null {
    if (this.state.currentIndex >= this.text.length) {
      return null;
    }
    return this.text[this.state.currentIndex];
  }

  getState(): TypingState {
    return { ...this.state };
  }

  getCharacterStates(): CharacterState[] {
    return [...this.characterStates];
  }

  getProgress(): number {
    return Math.round((this.state.currentIndex / this.text.length) * 100);
  }

  getText(): string {
    return this.text;
  }
}
