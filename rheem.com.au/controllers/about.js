'use strict'

const express = require('express')
const router = express.Router()
const Article = require('../model/Article')
const date = require('date-and-time')

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['about'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.about.pop()

      next()
    })
    .catch(next)
})

router.get('/media-releases/:media_release', (req, res, next) => {
  let log = req.app.locals.log,
    article = new Article(req.app.locals.dal),
    media_release_id = parseInt(req.params.media_release.split('-').pop())

  article.get_by_filter('media release')
    .then(media_releases => {

      let previous_article = null, article = null, next_article = null

      media_releases.forEach((item, index) => {
        if(item.id === media_release_id) {
          if(media_releases[index - 1]) {
            previous_article = media_releases[index - 1]
          }

          article = media_releases[index]

          if(media_releases[index + 1]) {
            next_article = media_releases[index + 1]
          }
        }
      })

      article.date = new Date(article.date)
      article.date = date.format(article.date, 'DD MMMM YYYY')

      res.locals.specific_data = {
        title: article.title + ' - Media Releases',
        previous_article: previous_article,
        article: article,
        next_article: next_article,
        article_type: 'media_releases'
      }

      req.view_name = 'article'

      next()
    })
    .catch(next)
})

router.get('/media-releases', (req, res, next) => {
  let log = req.app.locals.log,
    article = new Article(req.app.locals.dal),
    from_year = 2013, to_year = parseInt(new Date().getYear()) + 1900, years = []

  for(let year = from_year; year <= to_year; year++) {
    years.push(year)
  }

  article.get_by_filter('media release')
    .then(media_releases => {
      let year = parseInt(req.query['year']) || to_year,
        filtered_media_releases = []

      media_releases.forEach(media_release => {

        let media_release_year = parseInt(media_release.date.split('-')[0])
        if(media_release_year === year) {
          filtered_media_releases.push(media_release)
        }

        media_release.date = new Date(media_release.date)
        media_release.date = date.format(media_release.date, 'DD MMMM YYYY')
      })

      res.locals.specific_data = {
        title: 'Media Releases',
        year: year, years: years,
        media_releases: filtered_media_releases
      }

      req.view_name = 'media_releases'

      next()
    })
    .catch(next)
})

module.exports = router
