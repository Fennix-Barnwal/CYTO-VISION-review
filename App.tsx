import { MotionConfig } from 'framer-motion';
import { CytoVisionReviewApp } from './components/CytoVisionReviewApp';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CytoVisionReviewApp />
    </MotionConfig>
  );
}

export default App;
