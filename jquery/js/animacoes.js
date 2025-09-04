$(document).ready(function(){

    $("#btnMostrar").click(function(){
        $("#box").show()         // Mostrar
    })
   
    $("#btnEsconder").click(function(){
        $("#box").hide()        // Esconder   
    })
    
    $("#btnAlternar").click(function(){
        $("#box").toggle()     // Alternar
    })
    
    $("#btnFade").click(function(){
        $("#box").fadeToggle(1800)  // 1800ms
    })

    $("#btnSlide").click(function(){
        $("#box").slideToggle(1800)     // 1800ms tempo de deslizamento
    })

    $("#btnAnimar").click(function(){
        $("#box").animate({
            width: "300px",
            height: "300px",
            opacity: 0.5,
            borderRadius: "50%"
        }, 2000).delay(2000).animate({
            width: "150px",
            height: "150px",
            opacity: 1,
            borderRadius: "10%"
        }, 2000)           
        })   
    })

