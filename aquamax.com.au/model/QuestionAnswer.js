'use strict'

class QuestionAnswer {
  constructor(dal) {
    this.dal = dal
    this.groups = {}

    this.load = this.load.bind(this)
  }

  parse(data) {
    data.forEach(qa => {
      if(!this.groups[qa.type]) {
        this.groups[qa.type] = []
      }

      this.groups[qa.type].push(qa)
    })
  }

  load() {
    return this.dal.get_all({ drupal: ['questions_answers'] })
      .then(data => this.parse(data.drupal.questions_answers))
  }

  get_all() {
    return this.groups
  }

  get_group(key) {
    return this.groups[key]
  }
}

module.exports = QuestionAnswer
