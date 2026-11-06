interface TodoButtonProps {
   isCompleted: boolean;
   onComplete: () => void;
}

function CompleteTodoButton({ isCompleted, onComplete }: TodoButtonProps) {
   return (
      <button type="button" onClick={onComplete}>
         {isCompleted ? "Completed" : "Complete"}
      </button>
   );
}

export default CompleteTodoButton;