import DefaultTheme from 'vitepress/theme'
import AtlasLayout from './AtlasLayout.vue'
import './shell.css'
import './atlas.css'

export default { ...DefaultTheme, Layout: AtlasLayout }
