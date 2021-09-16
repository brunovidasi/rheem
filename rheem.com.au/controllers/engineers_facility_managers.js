'use strict'

const express = require('express')
const router = express.Router()
const Article = require('../model/Article')
const date = require('date-and-time')

router.get('/case-studies/:case_study', (req, res, next) => {
  let log = req.app.locals.log,
    article = new Article(req.app.locals.dal),
    case_study_id = parseInt(req.params.case_study.split('-').pop())

    article.get_by_filter('case study')
      .then(media_releases => {
        media_releases.forEach(item => {
          if(item.id === case_study_id) {
            article = item
          }
        })

        article.date = new Date(article.date)
        article.date = date.format(article.date, 'DD MMMM YYYY')

        res.locals.specific_data = {
          title: article.title + ' - Case Studies',
          article: article,
          article_type: 'case_studies'
        }

        req.view_name = 'article'

        res.locals.js.push('case_study')

        next()
      })
      .catch(next)
})

// router.get('/case-studies', (req, res, next) => {
//   let log = req.app.locals.log,
//     dal = req.app.locals.dal,
//     article = new Article(req.app.locals.dal)
//
//     dal.get_all({ drupal: ['case_studies'] })
//       .then(data => {
//         res.locals.specific_data = data.drupal.case_studies.pop()
//       })
//       .then(() => article.get_by_filter('case study'))
//       .then(case_studies => {
//         res.locals.specific_data.case_studies = case_studies
//
//         req.view_name = 'case_studies'
//
//         next()
//       })
//       .catch(next)
// })

router.get('/case-studies', (req, res, next) => {
  let log = req.app.locals.log,
    dal = req.app.locals.dal,
    article = new Article(req.app.locals.dal)

    dal.get_all({ drupal: ['case_studies', 'new_case_study'] })
      .then(data => {
        res.locals.specific_data = data.drupal.case_studies.pop()
        res.locals.specific_data.case_studies = data.drupal.new_case_study

        req.session.flow = 'commercial'

        req.view_name = 'case_studies'

        res.locals.js.push('case_study')

        next()
      })
      .catch(next)
})

router.get('/', (req, res, next) => {
  let log = req.app.locals.log, dal = req.app.locals.dal

  dal.get_all({ drupal: ['engineers_facility_managers'] })
    .then(data => {
      data = data.drupal

      res.locals.specific_data = data.engineers_facility_managers.pop()

      req.session.flow = 'commercial'

      req.view_name = 'engineers_facility_managers'

      next()
    })
    .catch(next)
})

module.exports = router
