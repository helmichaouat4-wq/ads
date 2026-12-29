var temp_services = "#acceuil";
	var temp_solution="#acceuil_solution";
	var temp_exp="#acceuil_expertise";
	var temp_near="#acceuil_nearshoring";
	var temp = "#st-panel-1";
	
	var rtime = new Date(1, 1, 2000, 12,00,00);
	var timeout = false;
	var delta = 200;
	$(window).resize(function() {
    rtime = new Date();
    if (timeout === false) {
        timeout = true;
        setTimeout(resizeend, delta);
    }
	});

	function resizeend() {
    if (new Date() - rtime < delta) {
        setTimeout(resizeend, delta);
    } else {
        timeout = false;
        
		goto_services(temp_services, this);
		goto_solution(temp_solution, this);
		goto_exp(temp_exp, this);
		goto_near(temp_near, this);
		scrollto(temp, this);
	
    }               
	}
	

function goto_services(id, t){	
	//animate to the div id.
	$(".contentbox-wrapper1").animate({"left": -($(id).position().left)}, 600);
	
	// remove "active" class from all links inside #nav
   temp_services=id;
}
function goto_solution(id, t){	
	//animate to the div id.
	$(".contentbox-wrapper2").animate({"left": -($(id).position().left)}, 600);
	
	// remove "active" class from all links inside #nav
   temp_solution=id;
}
function goto_exp(id, t){	
	//animate to the div id.
	$(".contentbox-wrapper3").animate({"left": -($(id).position().left)}, 600);
	
	// remove "active" class from all links inside #nav
   temp_exp=id;
}
function goto_near(id, t){	
	//animate to the div id.
	$(".contentbox-wrapper4").animate({"left": -($(id).position().left)}, 600);
	
	// remove "active" class from all links inside #nav
   temp_near=id;
}



					function scrollto(id, t) {
                 	
	$(".st-scroll").animate({"top": -($(id).position().top)}, 000);
	
	temp=id;
	                }
					
function acceuil_exper(){
	 if(document.getElementById("service_exp").style.left!="0px"){
		document.getElementById("service_exp").style.left="0px";
		 setTimeout('document.getElementById("service_exp").style.left="-2000px"',800);
		
		
	}
	
	  document.getElementById("wrap_exper_1").style.display="block";
	  document.getElementById("wrap_exper_2").style.display="none";
	 document.getElementById("acc_exper").style.background="#008cd3";
	  document.getElementById("quantitative").style.background="none"
	  document.getElementById("risk").style.background="none"
	  document.getElementById("devit_exper").style.background="none"
	  document.getElementById("devrap_exper").style.background="none"
	   document.getElementById("metier").style.background="none"
	  
	}
   function quantitative(){
	   if(document.getElementById("service_exp").style.left!="0px"){
		document.getElementById("service_exp").style.left="0px";
		 setTimeout('document.getElementById("service_exp").style.left="-2000px"',800);
		
		
	}
	  document.getElementById("wrap_exper_1").style.display="none";
	  document.getElementById("wrap_exper_2").style.display="block";
	   document.getElementById("acc_exper").style.background="none";
	  document.getElementById("quantitative").style.background="#008cd3"
	  document.getElementById("risk").style.background="none"
	  document.getElementById("devit_exper").style.background="none"
	  document.getElementById("devrap_exper").style.background="none"
	   document.getElementById("metier").style.background="none"
	}
	
	function risk(){
		 if(document.getElementById("service_exp").style.left!="0px"){
		document.getElementById("service_exp").style.left="0px";
		 setTimeout('document.getElementById("service_exp").style.left="-2000px"',800);
		
		
	}
	document.getElementById("wrap_exper_1").style.display="none";
	document.getElementById("wrap_exper_2").style.display="none";
	document.getElementById("wrap_exper_3").style.display="block";
	document.getElementById("acc_exper").style.background="none";
	  document.getElementById("quantitative").style.background="none"
	  document.getElementById("risk").style.background="#008cd3"
	  document.getElementById("devit_exper").style.background="none"
	  document.getElementById("devrap_exper").style.background="none"
	   document.getElementById("metier").style.background="none"
	
	}
   
   function devit_exper(){
	   if(document.getElementById("service_exp").style.left!="0px"){
		document.getElementById("service_exp").style.left="0px";
		 setTimeout('document.getElementById("service_exp").style.left="-2000px"',800);
		
		
	}
   document.getElementById("wrap_exper_1").style.display="none";
	document.getElementById("wrap_exper_2").style.display="none";
	document.getElementById("wrap_exper_3").style.display="none";
	document.getElementById("wrap_exper_4").style.display="block";
	document.getElementById("acc_exper").style.background="none";
	  document.getElementById("quantitative").style.background="none"
	  document.getElementById("risk").style.background="none"
	  document.getElementById("devit_exper").style.background="#008cd3"
	  document.getElementById("devrap_exper").style.background="none"
	   document.getElementById("metier").style.background="none"
   }
   
   function devrap_exper(){
	   if(document.getElementById("service_exp").style.left!="0px"){
		document.getElementById("service_exp").style.left="0px";
		 setTimeout('document.getElementById("service_exp").style.left="-2000px"',800);
		
		
	}
     document.getElementById("wrap_exper_1").style.display="none";
	document.getElementById("wrap_exper_2").style.display="none";
	document.getElementById("wrap_exper_3").style.display="none";
	document.getElementById("wrap_exper_4").style.display="none";
	document.getElementById("wrap_exper_5").style.display="block";

	document.getElementById("acc_exper").style.background="none";
	  document.getElementById("quantitative").style.background="none"
	  document.getElementById("risk").style.background="none"
	  document.getElementById("devit_exper").style.background="none"
	  document.getElementById("devrap_exper").style.background="#008cd3"
	   document.getElementById("metier").style.background="none"
   }
   function metier(){
	    if(document.getElementById("service_exp").style.left!="0px"){
		document.getElementById("service_exp").style.left="0px";
		 setTimeout('document.getElementById("service_exp").style.left="-2000px"',800);
		
		
	}
     document.getElementById("wrap_exper_1").style.display="none";
	document.getElementById("wrap_exper_2").style.display="none";
	document.getElementById("wrap_exper_3").style.display="none";
	document.getElementById("wrap_exper_4").style.display="none";
	document.getElementById("wrap_exper_5").style.display="none";
	document.getElementById("wrap_exper_6").style.display="block";

	document.getElementById("acc_exper").style.background="none";
	  document.getElementById("quantitative").style.background="none"
	  document.getElementById("risk").style.background="none"
	  document.getElementById("devit_exper").style.background="none"
	  document.getElementById("devrap_exper").style.background="none"
	   document.getElementById("metier").style.background="#008cd3"
   }
   		$(function() {
			
				$('#da-slider').cslider({
					autoplay	: true,
					bgincrement	: 450,
					
					});
				
			});
			
			

function hideshow() {
   
   var elem1=document.getElementById("reduce_nav");
   if(elem1.style.display=="block"){
   elem1.style.display="none";
   
   }   
   else
    elem1.style.display="block";
   
   
	}
function changebtn(){

if(document.getElementById("reduce_nav").style.display!='none' ){
document.getElementById("hide_show").className='activebtn';
}
else{
document.getElementById("hide_show").className='';

}


}


	
	
function closemenu(){
var elem2=document.getElementById("reduce_nav");

elem2.style.display="none";
document.getElementById("hide_show").className='';

}
function acceuil_near(){
	if(document.getElementById("service5").style.left!="0px"){
		document.getElementById("service5").style.left="0px";
		 setTimeout('document.getElementById("service5").style.left="-2000px"',800);
		
		
	}
	  document.getElementById("wrap_near_1").style.display="block";
	  document.getElementById("wrap_near_2").style.display="none";
	 document.getElementById("acc_near").style.background="#00A79D";
	  document.getElementById("nearshoring").style.background="none"
	  document.getElementById("why").style.background="none"
	  
	}
   function nearshoring(){
	   if(document.getElementById("service5").style.left!="0px"){
		document.getElementById("service5").style.left="0px";
		 setTimeout('document.getElementById("service5").style.left="-2000px"',800);
		
		
	}
	  document.getElementById("wrap_near_1").style.display="none";
	  document.getElementById("wrap_near_2").style.display="block";
	   document.getElementById("acc_near").style.background="none";
	  document.getElementById("nearshoring").style.background="#00A79D"
	  document.getElementById("why").style.background="none"
	}
	
	function why(){
		if(document.getElementById("service5").style.left!="0px"){
		document.getElementById("service5").style.left="0px";
		 setTimeout('document.getElementById("service5").style.left="-2000px"',800);
		
		
	}
	document.getElementById("wrap_near_1").style.display="none";
	document.getElementById("wrap_near_2").style.display="none";
	document.getElementById("wrap_near_3").style.display="block";
	document.getElementById("acc_near").style.background="none";
	  document.getElementById("nearshoring").style.background="none"
	  document.getElementById("why").style.background="#00A79D"
	  
	
	}
   
  
function servicebtn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1.gif';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	 
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	  
	  setTimeout (
	  function() 
  {
    document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
  }, 7000.1 );
	}

function servicesacceuil_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1.gif';
      document.getElementById('rapide_img').src = 'images/rap_img_stop.png';

	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
                   setTimeout (
	  function() 
  {
    document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
  }, 7000.1 );  
                }
				
				
				function devit_btn(){
      document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
      document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
                    
                }
				
				
				
function devrapide_btn(){
                    document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
					document.getElementById('rapide_img').src = 'images/rap_imganim.gif';
	  				document.getElementById('risk_img').src = 'images/risk_img_stop.png';
					
					
                }
					                    
                
				

				
								
function conseil_btn(){
                   document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
      			   document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  			   document.getElementById('risk_img').src = 'images/risk_img_stop.png';
                    
                }
								
function support_btn(){
                    document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
      			   document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  			   document.getElementById('risk_img').src = 'images/risk_img_stop.png';
                    
                }


function solutionbtn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	
	
	function solutionacceuil_btn(){
	 document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
		
	}
	
	function quantara_btn(){
	 document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  		 setTimeout (
	  function() 
  {
  }, 3000.3 );
		
	}
	
	function almalia_btn(){
	 document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
		
	}
	
		function qgpu_btn(){
	 document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
		
	}
	
		function toolkit_btn(){
	 document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
		
	}
	
	
	function expertisebtn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	function expertiseacceuil_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	function quantitative_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	function risk_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	
	function devit_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	
	function expdevrap_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	function metier_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	function nearshoringbtn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	
		function nearshoringacceuil_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	function nearshoringquant_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img_stop.png';
	  
	}
	
	function nearshoringrisk_btn(){
	  document.getElementById('services_acceuilgif').src = 'images/acceuil_img1_stop.png';
	  document.getElementById('rapide_img').src = 'images/rap_img_stop.png';
	  document.getElementById('risk_img').src = 'images/risk_img.gif';
	  
	}
				
	function acceuil(){
	
	if(document.getElementById("service2").style.left!="0px"){
		document.getElementById("service2").style.left="0px";
		 setTimeout('document.getElementById("service2").style.left="-2000px"',800);
		
		
	}
	  document.getElementById("wrap").style.display="block";
	  document.getElementById("wrap_it").style.display="none";
	  document.getElementById("acc").style.background="#ff9933";
	  document.getElementById("devit").style.background="none"
	  document.getElementById("devrap").style.background="none"
	  document.getElementById("cons").style.background="none"
	  document.getElementById("suppapp").style.background="none"
	  
	}
   function it(){
	  
 
	if(document.getElementById("service2").style.left!="0px"){
		document.getElementById("service2").style.left="0px";
		 setTimeout('document.getElementById("service2").style.left="-2000px"',800);
		
		
	}
	 
	  document.getElementById("wrap").style.display="none";
	  document.getElementById("wrap_it").style.display="block";
	  document.getElementById("acc").style.background="none";
	  document.getElementById("devit").style.background="#ff9933"
	  document.getElementById("devrap").style.background="none"
	  document.getElementById("cons").style.background="none"
	  document.getElementById("suppapp").style.background="none"
	}
	
	function rapide(){
		 
     if(document.getElementById("service2").style.left!="0px"){
		document.getElementById("service2").style.left="0px";
		 setTimeout('document.getElementById("service2").style.left="-2000px"',800);
		
		
	}
	document.getElementById("wrap").style.display="none";
	document.getElementById("wrap_it").style.display="none";
	document.getElementById("wrap_rapide").style.display="block";
	document.getElementById("acc").style.background="none";
	document.getElementById("devit").style.background="none"
	document.getElementById("devrap").style.background="#ff9933"
	document.getElementById("cons").style.background="none"
	document.getElementById("suppapp").style.background="none"
	
	}
   
   function conseil(){
	 if(document.getElementById("service2").style.left!="0px"){
		document.getElementById("service2").style.left="0px";
		 setTimeout('document.getElementById("service2").style.left="-2000px"',800);
		
		
	}
   document.getElementById("wrap").style.display="none";
	document.getElementById("wrap_it").style.display="none";
	document.getElementById("wrap_rapide").style.display="none";
	document.getElementById("conseil").style.display="block";
	document.getElementById("acc").style.background="none";
	  document.getElementById("devit").style.background="none"
	  document.getElementById("devrap").style.background="none"
	  document.getElementById("cons").style.background="#ff9933"
	  document.getElementById("suppapp").style.background="none"
   }
   
   function support(){
	 if(document.getElementById("service2").style.left!="0px"){
		document.getElementById("service2").style.left="0px";
		 setTimeout('document.getElementById("service2").style.left="-2000px"',800);
		
		
	}
     
     document.getElementById("wrap").style.display="none";
	document.getElementById("wrap_it").style.display="none";
	document.getElementById("wrap_rapide").style.display="none";
	document.getElementById("conseil").style.display="none";
	document.getElementById("support_applicatif").style.display="block";
	document.getElementById("acc").style.background="none";
	  document.getElementById("devit").style.background="none"
	  document.getElementById("devrap").style.background="none"
	  document.getElementById("cons").style.background="none"
	  document.getElementById("suppapp").style.background="#ff9933"
   }
   
 function acceuil_solution(){
	if(document.getElementById("service3").style.left!="0px"){
		document.getElementById("service3").style.left="0px";
		 setTimeout('document.getElementById("service3").style.left="-2000px"',800);
		
		
	}
	  document.getElementById("wrap_sol_1").style.display="block";
	  document.getElementById("wrap_sol_2").style.display="none";
	 document.getElementById("acc_sol").style.background="#a0cd4e";
	  document.getElementById("quantara").style.background="none"
	  document.getElementById("almalia").style.background="none"
	  document.getElementById("qgpu").style.background="none"
	  document.getElementById("toolkit").style.background="none"
	  
	}
   function quantara(){
	   if(document.getElementById("service3").style.left!="0px"){
		document.getElementById("service3").style.left="0px";
		 setTimeout('document.getElementById("service3").style.left="-2000px"',800);
		
		
	}
	  document.getElementById("wrap_sol_1").style.display="none";
	  document.getElementById("wrap_sol_2").style.display="block";
	   document.getElementById("acc_sol").style.background="none";
	  document.getElementById("quantara").style.background="#a0cd4e"
	  document.getElementById("almalia").style.background="none"
	  document.getElementById("qgpu").style.background="none"
	  document.getElementById("toolkit").style.background="none"
	}
	
	function almalia(){
		if(document.getElementById("service3").style.left!="0px"){
		document.getElementById("service3").style.left="0px";
		 setTimeout('document.getElementById("service3").style.left="-2000px"',800);
		
		
	}
	document.getElementById("wrap_sol_1").style.display="none";
	document.getElementById("wrap_sol_2").style.display="none";
	document.getElementById("wrap_sol_3").style.display="block";
	document.getElementById("acc_sol").style.background="none";
	  document.getElementById("quantara").style.background="none"
	  document.getElementById("almalia").style.background="#a0cd4e"
	  document.getElementById("qgpu").style.background="none"
	  document.getElementById("toolkit").style.background="none"
	
	}
   
   function qgpu(){
	   if(document.getElementById("service3").style.left!="0px"){
		document.getElementById("service3").style.left="0px";
		 setTimeout('document.getElementById("service3").style.left="-2000px"',800);
		
		
	}
   document.getElementById("wrap_sol_1").style.display="none";
	document.getElementById("wrap_sol_2").style.display="none";
	document.getElementById("wrap_sol_3").style.display="none";
	document.getElementById("wrap_sol_4").style.display="block";
	document.getElementById("acc_sol").style.background="none";
	  document.getElementById("quantara").style.background="none"
	  document.getElementById("almalia").style.background="none"
	  document.getElementById("qgpu").style.background="#a0cd4e"
	  document.getElementById("toolkit").style.background="none"
   }
   
   function toolkit(){
	   if(document.getElementById("service3").style.left!="0px"){
		document.getElementById("service3").style.left="0px";
		 setTimeout('document.getElementById("service3").style.left="-2000px"',800);
		
		
	}
     document.getElementById("wrap_sol_1").style.display="none";
	document.getElementById("wrap_sol_2").style.display="none";
	document.getElementById("wrap_sol_3").style.display="none";
	document.getElementById("wrap_sol_4").style.display="none";
	document.getElementById("wrap_sol_5").style.display="block";
	document.getElementById("acc_sol").style.background="none";
	  document.getElementById("quantara").style.background="none"
	  document.getElementById("almalia").style.background="none"
	  document.getElementById("qgpu").style.background="none"
	  document.getElementById("toolkit").style.background="#a0cd4e"
   }
   	function showmenu() {
			    if(document.getElementById("st-control-1").style.display == "none"){
				   document.getElementById("st-control-1").style.display ="block";
				   document.getElementById("st-control-2").style.display = "block";
				   document.getElementById("st-control-3").style.display = "block";
				   document.getElementById("st-control-4").style.display = "block";
				   document.getElementById("st-control-5").style.display = "block";
				   document.getElementById("st-control-6").style.display = "block";
				   
				   document.getElementById("btn1").style.display ="block";
				   document.getElementById("btn2").style.display ="block";
				   document.getElementById("btn3").style.display ="block";
				   document.getElementById("btn4").style.display ="block";
				   document.getElementById("btn5").style.display ="block";
				   document.getElementById("btn6").style.display ="block";
			   
			   }
			   
			   else{
				   document.getElementById("st-control-1").style.display = "none" ;
				   document.getElementById("st-control-2").style.display = "none";
				   document.getElementById("st-control-3").style.display = "none";
				   document.getElementById("st-control-4").style.display = "none";
				   document.getElementById("st-control-5").style.display = "none";
				   document.getElementById("st-control-6").style.display = "none";
				   document.getElementById("btn1").style.display ="none";
				   document.getElementById("btn2").style.display ="none";
				   document.getElementById("btn3").style.display ="none";
				   document.getElementById("btn4").style.display ="none";
				   document.getElementById("btn5").style.display ="none";
				   document.getElementById("btn6").style.display ="none";
			   
			}
		}
		
		


function showoverly(){

document.getElementById('overlay').style.display="block";

}
 function preloader(){
                    document.getElementById("loading").style.display = "none";
                    document.getElementById("content2").style.display = "block";
					document.getElementById("wide_acceuil").click();	
document.getElementById("reduce_acceuil").click();
                }//preloader
               	
					

function rubriqueinit(){
	
document.getElementById("acceuil_btn").click();
document.getElementById("acceuil_btn_solution").click();
document.getElementById("acceuil_btn_nearshoring").click();
document.getElementById("acceuil_btn_expertise").click();
document.getElementById("acceuil_btn_apropos").click();

}


function show(){
document.getElementById("labelpop").style.display="block";
}
$( document ).on( 'keydown', function ( e ) {
    if ( e.keyCode === 27 ) { // ESC
       document.getElementById("labelpop").style.display="none";
	   document.getElementById('overlay').style.display="none";
	   
    }
});
function closepopup(){
	 document.getElementById("labelpop").style.display="none";
	 document.getElementById('overlay').style.display="none";
}
MaxImgLoad=9; //Nombre d Image
ImgLoad=-1;

function loading(){
ImgLoad++;
Pourcentage=Math.round((ImgLoad * 100) / MaxImgLoad);

if (document.getElementById("textpourcenatge")) {
var test=document.getElementById("textpourcenatge");
test.textContent =  Pourcentage + "%";

} 
if (document.getElementById("loadingbar")) {
var bar=document.getElementById("loadingbar");
var w = $(window).width();
var h = $(window).height();
var sprite=document.getElementById("sprite");

var height = $('#logo-ads').height();
var top = $('#logo-ads').position().top;
var pos = top + height + 20;
var logo=document.getElementById("logo-ads");
var inprogress=document.getElementById("inprogress");
bar.style.width= Pourcentage + "%";
var divW = $(logo).width();
var divH = $(logo).height();
var progressW = $(inprogress).width();
logo.style.width="350px";  
logo.style.position="absolute";
logo.style.top = (h/2)-(divH/2)+"px";
logo.style.left = (w/2)-(divW/2)+"px";
inprogress.style.left = (w/2)-(progressW/2)+"px";
}
if(Pourcentage == 100){
setTimeout(function(){
	$("#loadingbackground").fadeOut();
	$("#loadingbar").fadeOut();
	$("#logo-ads").animate({ top : "0%" , left:"0%" , width:"200px" }, 1000);
	$('#sprite').fadeOut();
	$('#staticloadingbar').fadeOut();
	$('#inprogress').fadeOut();
},3000);
	
}
	
}
loading();

function erreurmsg(){
	var  msg_erreur= document.getElementById("inaccessible");
msg_erreur.style.display="block";
document.getElementById('overlay').style.display="block";
}

function close_erreurmsg(){
msg_erreur.style.display="none";
document.getElementById('overlay').style.display="none";
}

function resetanimation(){
var ref1=document.getElementById("ref1");
var ref2=document.getElementById("ref2");
var ref3=document.getElementById("ref3");
var ref4=document.getElementById("ref4");
var ref5=document.getElementById("ref5");
ref1.style.left="-600px";
ref2.style.top="-500px";
ref3.style.left="800px";
ref4.style.left="-600px";
ref5.style.left="800px";
}	
function resetanimation2(){
var  ref6=document.getElementById("hichem");
var ref7=document.getElementById("skandar");
ref6.style.left="800px";
ref7.style.left="-800px";
}	

function SkandarDescriptionFlip(){
var SkandarFlipper = document.getElementById('skandar-description');


if(!(SkandarFlipper.className.indexOf("hover") > -1)){
	SkandarFlipper.className = SkandarFlipper.className + " hover";
}
else {
SkandarFlipper.className = SkandarFlipper.className.replace(" hover","");
}

}

function hichemDescriptionFlip(){
var HichemFlipper = document.getElementById('hichem-description');


if(!(HichemFlipper.className.indexOf("hover") > -1)){
	HichemFlipper.className = HichemFlipper.className + " hover";
}
else {
HichemFlipper.className = HichemFlipper.className.replace(" hover","");
}

}

