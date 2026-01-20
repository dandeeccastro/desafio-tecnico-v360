import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ['formInput']
  connect() {
    this.formInputTarget.focus()
    var len = this.formInputTarget.value.length;
    this.formInputTarget.setSelectionRange(len, len);
  }
}
