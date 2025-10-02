var express = require('express');
var router = express.Router();
var pool=require('./pool')
var upload= require('./multer')
var LocalStorage = require('node-localstorage').LocalStorage;
localStorage = new LocalStorage('./scratch');


/* GET home page. */
router.get('/studentinterface', function(req, res, next) {
  try{
    var data=JSON.parse(localStorage.getItem("ADMIN"))
    if(data==null)
    res.render('loginpage',{message:''});
    else
    res.render('studentinterface',{message:''});
  }
  catch(e)
  {
    res.render('loginpage',{message:''});
  }
    
  });
  

router.post('/submit_student',upload.single('picture'),function(req,res){
  console.log("body",req.body);
  console.log("file",req.file);

  pool.query("insert into student(categoryid, typeid, courseid, studentname, contact, email, password, status, picture)values(?,?,?,?,?,?,?,?,?)",
[req.body.categoryid,req.body.typeid,req.body.courseid,req.body.studentname,req.body.contact,req.body.email,req.body.password,req.body.status,req.file.filename],function(error,result){
    if(error)
    { console.log('9999',error)
      res.render("studentinterface",{message:'Server Error:Fail to Submit Record'})
    }
    else
    { console.log(result)
      res.render("studentinterface",{message:'Student Registered Successfully...'})
    }
  })
})
router.get('/displayallstudents', function(req, res, next) {
  try{
    var data=JSON.parse(localStorage.getItem("ADMIN"))
    if(data==null)
    {res.render('loginpage',{message:''});}
    else{
  pool.query("select S.*,(select C.categoryname from category C where C.categoryid=S.categoryid) as categoryname,(select T.typename from streamtype T where T.typeid=S.typeid) as typename,(select Co.coursename from courses Co where Co.courseid=S.courseid) as coursename from student S",function(error,result){
if(error)
{  console.log(error)
  res.render('displayallstudents',{data:[],status:false,message:'Server Error:Pls Contact to server Admin...'});
}
else
{ console.log("OUTPUT",result)
  if(result.length==0)
  {
    res.render('displayallstudents',{data:[],message:'No record found...',status:false});
  }
  else
  { 
    res.render('displayallstudents',{data:result,message:'Success',status:true});
  }
}
    
})
    }
  }
  catch(e)
{
  res.render('loginpage',{message:''});
}


});

router.get('/display_students_byid', function(req, res, next) {
pool.query("select S.*,(select C.categoryname from category C where C.categoryid=S.categoryid) as categoryname,(select T.typename from  streamtype T where T.typeid=S.typeid) as typename,(select Co.coursename from  courses Co where Co.courseid=S.courseid) as coursename from student S where S.studentid = ?"
,[req.query.studentid],function(error,result){
if(error)
{
  res.render('displaystudentsbyid',{data:[],status:false,message:'Server Error:Pls Contact to server Admin...'});
}
else
{ 
  res.render('displaystudentsbyid',{data:result[0],message:'Success',status:true});
}
})
});
router.post('/edit_delete_student',function(req,res){
  var btn=req.body.btn
  if(btn=="Edit")
  {

 pool.query("update student set categoryid=?, typeid=?, courseid=?, studentname=?,contact=?,email=?,password=?, status=? where studentid=?",[req.body.categoryid,req.body.typeid,req.body.courseid,req.body.studentname,req.body.contact,req.body.email,req.body.password,req.body.status,req.body.studentid],function(error,result){
   if(error)
   { console.log(error)
    res.redirect("/student/displayallstudents")

   }
   else
   {  
     res.redirect("/student/displayallstudents")
   }


 })

}
else{
  pool.query("delete from student where studentid=?",[req.body.studentid],function(error,result){
    
    
  if(error)
    { console.log(error)
      res.redirect("/student/displayallstudents")
     }
    else
    { 
      res.redirect("/student/displayallstudents")
    }
  })

}
})
router.get('/show_picture', function(req, res, next) {

  res.render('showpicture',{data:req.query})
  
  })
  router.post('/edit_picture',upload.single('picture'),function(req,res){
    pool.query("update student set picture=? where studentid=?",[req.file.filename,req.body.studentid],function(error,result){
    if(error)
    { 
      res.redirect("/student/displayallstudents")
    }
    else
    { 
    
      res.redirect("/student/displayallstudents")
    }
    
    
    })
    
    })
    
    

module.exports = router;
