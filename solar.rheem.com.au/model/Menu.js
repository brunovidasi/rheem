'use strict'

class Menu {
  constructor(menu_data) {
    this.data = menu_data
  }

  /*
   * Building mobile menu from the main menu
   * @TODO Confirm with Patrick that repeated links are the same
   * @TODO Comment what each index (1, 2, 3) means
   */
  get_mobile() {
    let mobile_menu = [null, null, null]

    // hack: the drupal order was not working
    this.data.mobile.forEach(item => {
      switch(item.label) {
        case 'Residential':
          mobile_menu[0] = item
          break
        case 'Commercial':
          mobile_menu[1] = item
          break
        case 'About Rheem':
          mobile_menu[2] = item
          break
      }
    })

    return mobile_menu
  }

  build_submenu_item_groups(menu) {
    menu.forEach(item => {
      item.slug = item.path.substring(1).trim().split('/')[0]

      if(item.children) {
        let menu_groups = []

        while(item.children.length) {
          let group = item.children.splice(0, 3)
          if(group) {
            menu_groups.push(group)
          }
        }

        item.children = menu_groups
      }
    })

    return menu
  }
}

module.exports = Menu
