'use strict'

const title_case = (str) => {
  str = str.trim()

  if(str === '') {
    return str
  }

  return str.toLowerCase().split(' ')
    .map(word => {
      word = word.trim()

      if(word === '') {
        return word
      }

      return word.replace(word[0], word[0].toUpperCase())
    })
    .join(' ')
}

class Breadcrumbs {
  constructor(path, page_title) {
    this.path = path
    this.page_title = typeof page_title === 'undefined' ? path.replace(/[\/\-]/g, ' ').trim() : page_title
  }

  get_all() {
    let path_parts = this.path.split('/'),
      breadcrumbs = []

    path_parts.pop()
    if(this.path === '/') {
      path_parts = []
    }

    path_parts.forEach((part, index) => {
      let subpath_parts = path_parts.slice(0, index + 1),
        title = subpath_parts[subpath_parts.length - 1]

      if(title === '') {
        title = 'Home'
      }
      title = title_case(title.replace(/\-/g, ' '))
      title = title_case(title.replace('%c2%ae', '®'))

      let sub_path = subpath_parts.join('/')
      if(sub_path === '') {
        sub_path = '/'
      }

      breadcrumbs.push({
        title: title,
        path: sub_path
      })
    })

    breadcrumbs.push({
      title: title_case(this.page_title.replace(/\-/g, ' ')),
      path: null
    })

    return breadcrumbs
  }
}

module.exports = Breadcrumbs
