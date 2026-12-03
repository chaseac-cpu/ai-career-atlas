import DefaultTheme from 'vitepress/theme'
import PortfolioLayout from './PortfolioLayout.vue'
import './style.css'
import './shell.css'
import './hoboken.css'

export default {
  extends: DefaultTheme,
  Layout: PortfolioLayout
}
