import React from 'react'
import type { FooterProps } from '../../type/type'

const Footer = ({completedTasks}: FooterProps) => {
  if ( completedTasks) {
return (
    <footer>
      <code className='text-white flex justify-center items-center h-15'>
        Avec Taskflow tu as éliminé {completedTasks} tâche"s"
      </code>
    </footer>
  );
  }
  
};

export default Footer

