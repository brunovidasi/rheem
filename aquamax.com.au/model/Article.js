'use strict'

class Article {
  constructor(dal) {
    this.dal = dal
  }

  get_by_filter(type) {
    let key = `articles/${type}`

    return this.dal.get_all({ drupal: [key] })
      .then(data => {
        let articles = data.drupal[key]

        articles.forEach(article => {
          article.slug = article.title.toLowerCase()
            .replace(/\W/g, ' ')
            .replace(/  /g, ' ')
            .replace(/[\/\s]/g, '-')

          if(typeof article.body === 'undefined' || !article.body) {
            article.body = ''
          }

          let short_description = article.body
          short_description = short_description.replace(/<[^<>]*>/gi, '')
          short_description = short_description.replace(/\s/gi, ' ')
          article.short_description = short_description.substring(0, 150) + '...'
        })

        return articles
      })
  }
}

module.exports = Article
