function checkKWH(){

    let KWH = document.getElementById("kwh").value;
        if (KWH >= 0 && KWH <= 100) {window.alert("Lifeline Consumer : Discounted Electricity Areas")
        }
        else if (KWH >= 101 && KWH <= 200){window.alert ("Low Consumption : Normal residential rate")
        }
        else if (KWH >= 201 && KWH <= 300){window.alert ("Average Consumption : Typical electricity usage")
        } 
        else if (KWH >= 301 && KWH <= 500){window.alert ("High Consumption : Higher electricity usage")
        }
        else if (KWH > 500){window.alert ("Very High Consumption : Heavy electricity usage")
        }
        else {
            document.getElementById("error").innerText="ERROR: Please input a non-negative number"
        }
    }