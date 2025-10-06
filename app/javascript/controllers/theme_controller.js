import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    this.updateThemeIcons()
  }

  toggle() {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    }
    this.updateThemeIcons()
  }

  updateThemeIcons() {
    const darkIcon = document.getElementById('theme-toggle-dark-icon')
    const lightIcon = document.getElementById('theme-toggle-light-icon')
    
    if (document.documentElement.classList.contains('dark')) {
      darkIcon?.classList.add('hidden')
      lightIcon?.classList.remove('hidden')
    } else {
      darkIcon?.classList.remove('hidden')
      lightIcon?.classList.add('hidden')
    }
  }
}