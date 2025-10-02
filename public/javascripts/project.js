$(document).ready(function(){
    $.get('/category/fetch_all_category',function(data){        
        data.result.map((item)=>{
            $('#categoryid').append($('<option>').text(item.categoryname).val(item.categoryid))
                
            })
    })
    
    $('#categoryid').change(function(){
        $.get('/category/fetch_all_streamtype',{categoryid:$('#categoryid').val()},function(data){
            $('#typeid').empty()
            $('#typeid').append($('<option>').text('Stream'))
            data.result.map((item)=>{
                $('#typeid').append($('<option>').text(item.typename).val(item.typeid))
                    
                })
            })
    })
    $('#typeid').change(function(){
        $.get('/category/fetch_all_courses',{typeid:$('#typeid').val()},function(data){
            $('#courseid').empty()
            $('#courseid').append($('<option>').text('Course'))
            data.result.map((item)=>{
                $('#courseid').append($('<option>').text(item.coursename).val(item.courseid))
                })
            })
    })
    $('#picture').change(function(e){

        $('#productimage').attr('src',URL.createObjectURL(e.currentTarget.files[0]))
    })
    
    
})