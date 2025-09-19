import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface KeyboardProps {
  activeKey: string | null;
  className?: string;
  showFingerHints?: boolean;
}

const keyboardLayout = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
  [' ']
];

const fingerMapping: Record<string, string> = {
  // Left hand
  '1': 'left-pinky', 'q': 'left-pinky', 'a': 'left-pinky', 'z': 'left-pinky',
  '2': 'left-ring', 'w': 'left-ring', 's': 'left-ring', 'x': 'left-ring',
  '3': 'left-middle', 'e': 'left-middle', 'd': 'left-middle', 'c': 'left-middle',
  '4': 'left-index', 'r': 'left-index', 'f': 'left-index', 'v': 'left-index',
  '5': 'left-index', 't': 'left-index', 'g': 'left-index', 'b': 'left-index',
  
  // Right hand
  '6': 'right-index', 'y': 'right-index', 'h': 'right-index', 'n': 'right-index',
  '7': 'right-index', 'u': 'right-index', 'j': 'right-index', 'm': 'right-index',
  '8': 'right-middle', 'i': 'right-middle', 'k': 'right-middle', ',': 'right-middle',
  '9': 'right-ring', 'o': 'right-ring', 'l': 'right-ring', '.': 'right-ring',
  '0': 'right-pinky', 'p': 'right-pinky', ';': 'right-pinky', '/': 'right-pinky',
  '-': 'right-pinky', '[': 'right-pinky', "'": 'right-pinky',
  '=': 'right-pinky', ']': 'right-pinky',
  
  ' ': 'thumbs'
};

const fingerColors: Record<string, string> = {
  'left-pinky': 'bg-red-200 dark:bg-red-800',
  'left-ring': 'bg-orange-200 dark:bg-orange-800',
  'left-middle': 'bg-yellow-200 dark:bg-yellow-800',
  'left-index': 'bg-green-200 dark:bg-green-800',
  'right-index': 'bg-green-200 dark:bg-green-800',
  'right-middle': 'bg-yellow-200 dark:bg-yellow-800',
  'right-ring': 'bg-orange-200 dark:bg-orange-800',
  'right-pinky': 'bg-red-200 dark:bg-red-800',
  'thumbs': 'bg-purple-200 dark:bg-purple-800'
};

export function VirtualKeyboard({ activeKey, className, showFingerHints = true }: KeyboardProps) {
  const isKeyActive = (key: string) => {
    if (!activeKey) return false;
    return key.toLowerCase() === activeKey.toLowerCase();
  };

  const getKeyFingerColor = (key: string) => {
    if (!showFingerHints) return '';
    const finger = fingerMapping[key.toLowerCase()];
    return finger ? fingerColors[finger] : '';
  };

  const renderKey = (key: string, index: number) => {
    const isActive = isKeyActive(key);
    const fingerColor = getKeyFingerColor(key);
    const isSpaceBar = key === ' ';

    return (
      <motion.div
        key={`${key}-${index}`}
        className={cn(
          'keyboard-key border border-border rounded flex items-center justify-center text-sm font-mono font-medium',
          isSpaceBar ? 'col-span-6 h-10' : 'w-10 h-10',
          isActive ? 'active ring-2 ring-primary bg-primary text-primary-foreground' : 'bg-secondary hover:bg-secondary/80',
          fingerColor,
          className
        )}
        animate={isActive ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.1 }}
        data-testid={`key-${key === ' ' ? 'space' : key}`}
      >
        {key === ' ' ? 'SPACE' : key.toUpperCase()}
      </motion.div>
    );
  };

  return (
    <div className="bg-background border border-border rounded-lg p-4 space-y-2" data-testid="virtual-keyboard">
      {keyboardLayout.map((row, rowIndex) => (
        <div 
          key={rowIndex} 
          className={cn(
            'flex justify-center gap-1',
            rowIndex === 4 ? 'grid grid-cols-6' : 'flex'
          )}
        >
          {row.map((key, keyIndex) => renderKey(key, keyIndex))}
        </div>
      ))}
      
      {/* Finger hint indicator */}
      {showFingerHints && activeKey && (
        <motion.div 
          className="mt-4 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          data-testid="finger-hint"
        >
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full">
            <div className="w-3 h-3 bg-primary rounded-full finger-highlight"></div>
            <span className="text-sm font-medium">
              Use {getFingerName(fingerMapping[activeKey.toLowerCase()])} for '{activeKey.toUpperCase()}'
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function getFingerName(finger: string): string {
  const fingerNames: Record<string, string> = {
    'left-pinky': 'left pinky finger',
    'left-ring': 'left ring finger',
    'left-middle': 'left middle finger',
    'left-index': 'left index finger',
    'right-index': 'right index finger',
    'right-middle': 'right middle finger',
    'right-ring': 'right ring finger',
    'right-pinky': 'right pinky finger',
    'thumbs': 'thumbs'
  };
  
  return fingerNames[finger] || 'finger';
}
