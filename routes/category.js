var express = require('express');
var router = express.Router();
var pool=require("./pool")

/* GET users listing. */
router.get('/fetch_all_category', function(req, res, next) {
    pool.query("select * from category",function(error,result){
      if(error)
      {
        res.status(200).json({result:[],message:'Server error:issue in database'})
      }
      else
      { 
        res.status(200).json({result:result,message:'Success'})
      }
    })
});

router.get('/fetch_all_streamtype', function(req, res, next) {
  pool.query("select * from streamtype where categoryid=?",[req.query.categoryid],function(error,result){
    if(error)
    { console.log(error)
      res.status(200).json({result:[],message:'Server error:issue in database'})
    }
    else
    { 
      res.status(200).json({result:result,message:'Success'})
    }

  })

});
router.get('/fetch_all_courses', function(req, res, next) {
  pool.query("select * from courses where typeid=?",[req.query.typeid],function(error,result){
    if(error)
    { console.log('11',error)
      res.status(200).json({result:[],message:'Server error:issue in database'})
    }
    else
    { 
      res.status(200).json({result:result,message:'Success'})
    }
  })  
});


module.exports = router;
