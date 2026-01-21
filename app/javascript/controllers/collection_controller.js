import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ['progressBar', 'tasks']

  submit(e) {
    console.log('tchotchongo')
    /**
    // Getting which input elements are clicked or not
    const inputs = this.tasksTarget.getElementsByTagName('input')
    const checkboxes = [...inputs].filter((field) => field.id === 'task[done]');
    const checked = checkboxes.filter((checkbox) => !checkbox.hasAttribute('checked'))

    const total = checkboxes.length;
    let marked = checked.length;

    const clickedInput = e.currentTarget.getElementsByTagName('input')[0]

    if (clickedInput.hasAttribute('checked')) {
      marked -= 1
    } else {
      marked += 1
    }

    let finalClassName;

    // Setting classname to be added
    if (marked === 0) {
      finalClassName = 'w-0'
    } else if (marked === total) {
      finalClassName = 'w-full'
    } else {
      finalClassName = `w-${marked}/${total}`
    }

    for (const className of this.progressBarTarget.classList) {
      if (className.startsWith('w-')) {
        this.progressBarTarget.classList.remove(className)
      }
    }

    console.log(finalClassName)
    this.progressBarTarget.classList.add(finalClassName)
    */
  }
}

