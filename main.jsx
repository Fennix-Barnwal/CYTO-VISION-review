import {createRoot} from 'react-dom/client'
import {MotionConfig} from 'framer-motion'
import '@fontsource-variable/syne/index.css'
import '@fontsource-variable/manrope/index.css'
import '@fontsource/syne/700.css'
import '@fontsource/ibm-plex-mono/400.css'
import App from './App.jsx'
import './styles.css'
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>)
