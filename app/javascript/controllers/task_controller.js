import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ['toggleForm']

  submit() {
    this.toggleFormTarget.submit()
  }
}
