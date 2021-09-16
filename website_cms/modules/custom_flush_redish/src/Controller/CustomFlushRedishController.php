<?php

namespace Drupal\custom_flush_redish\Controller;

class CustomFlushRedishController {
    public function flushRedish(){
        
       
       
      
$filename = getcwd();
        
         if (!touch($filename.'/redisreloader/redisreload.flag')) {
            return array (
            '#markup' =>'Whoops, something went wrong can not create a flag for cron job'
        );
    
        } else {

                     return array (
                    '#markup' => 'Redis cache cleared successfully <br> <a href=".">Click</a> to go back to admin page'
                );


        }
    }
}