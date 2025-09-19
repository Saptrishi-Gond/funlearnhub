import { useState, useEffect, useCallback } from 'react';
import { TypingEngine, TypingState, CharacterState } from '@/lib/typing-engine';
import { TypingCalculator, TypingMetrics } from '@/lib/typing-metrics';

export interface TypingSessionState {
  engine: TypingEngine | null;
  typingState: TypingState | null;
  characterStates: CharacterState[];
  metrics: TypingMetrics | null;
  isActive: boolean;
  isPaused: boolean;
}

export function useTypingSession(text: string) {
  const [sessionState, setSessionState] = useState<TypingSessionState>({
    engine: null,
    typingState: null,
    characterStates: [],
    metrics: null,
    isActive: false,
    isPaused: false
  });

  // Initialize typing engine
  useEffect(() => {
    if (!text) return;

    const engine = new TypingEngine(text);
    
    const updateState = (state: TypingState) => {
      setSessionState(prev => ({ ...prev, typingState: state }));
    };

    const updateCharacters = (states: CharacterState[]) => {
      setSessionState(prev => ({ ...prev, characterStates: states }));
    };

    engine.setOnStateChange(updateState);
    engine.setOnCharacterChange(updateCharacters);

    setSessionState(prev => ({
      ...prev,
      engine,
      typingState: engine.getState(),
      characterStates: engine.getCharacterStates()
    }));
  }, [text]);

  // Calculate metrics whenever typing state changes
  useEffect(() => {
    if (!sessionState.typingState || !sessionState.typingState.startTime) {
      setSessionState(prev => ({ ...prev, metrics: null }));
      return;
    }

    const state = sessionState.typingState;
    const metrics = TypingCalculator.calculateMetrics(
      state.correctCharacters,
      state.correctCharacters + state.incorrectCharacters,
      state.errors,
      state.startTime!
    );

    setSessionState(prev => ({ ...prev, metrics }));
  }, [sessionState.typingState]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (!sessionState.engine || !sessionState.isActive || sessionState.isPaused) {
      return;
    }

    // Prevent default behavior for certain keys
    if (['Tab', 'Enter'].includes(event.key)) {
      event.preventDefault();
    }

    sessionState.engine.processKeypress(event.key);
  }, [sessionState.engine, sessionState.isActive, sessionState.isPaused]);

  // Set up keyboard event listeners
  useEffect(() => {
    if (sessionState.isActive && !sessionState.isPaused) {
      window.addEventListener('keydown', handleKeyPress);
      return () => {
        window.removeEventListener('keydown', handleKeyPress);
      };
    }
  }, [handleKeyPress, sessionState.isActive, sessionState.isPaused]);

  const startSession = useCallback(() => {
    setSessionState(prev => ({ ...prev, isActive: true, isPaused: false }));
  }, []);

  const pauseSession = useCallback(() => {
    setSessionState(prev => ({ ...prev, isPaused: true }));
  }, []);

  const resumeSession = useCallback(() => {
    setSessionState(prev => ({ ...prev, isPaused: false }));
  }, []);

  const resetSession = useCallback(() => {
    if (sessionState.engine) {
      sessionState.engine.reset();
    }
    setSessionState(prev => ({
      ...prev,
      isActive: false,
      isPaused: false,
      metrics: null
    }));
  }, [sessionState.engine]);

  const endSession = useCallback(() => {
    setSessionState(prev => ({ ...prev, isActive: false, isPaused: false }));
  }, []);

  return {
    ...sessionState,
    startSession,
    pauseSession,
    resumeSession,
    resetSession,
    endSession,
    currentChar: sessionState.engine?.getCurrentChar() || null,
    progress: sessionState.engine?.getProgress() || 0,
    isCompleted: sessionState.typingState?.isCompleted || false
  };
}
