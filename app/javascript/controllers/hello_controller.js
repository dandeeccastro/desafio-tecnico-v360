import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ['sidebar'];
  submit(e) {
    this.element.submit()
  }

  toggle(e) {
    console.log(this.sidebarTarget.children)
    if (this.sidebarTarget.classList.contains('w-72')) {
      this.sidebarTarget.classList.remove('w-72')
      this.sidebarTarget.classList.add('w-0')
      for (const child of this.sidebarTarget.children) {
        child.classList.add('invisible')
      }
    } else {
      this.sidebarTarget.classList.remove('w-0')
      this.sidebarTarget.classList.add('w-72')
      for (const child of this.sidebarTarget.children) {
        if (child.classList.contains('invisible')) {
          child.classList.remove('invisible')
        }
      }
    }
  }
}
