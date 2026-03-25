var options = {
    series: [{
        name: 'Land Transport',
        data: [44, 55, 57, 56, 61, 58, 63, 60, 66]
    }, {
        name: 'Sea Freight',
        data: [76, 85, 101, 98, 87, 105, 91, 114, 94]
    }, {
        name: 'Air Freight',
        data: [35, 41, 36, 26, 45, 48, 52, 53, 41]
    }],
    chart: {
        type: 'bar',
        height: 350,
        toolbar: { show: false }
    },
    colors: ['#27ae60', '#2980b9', '#d1d8e0'], 
    plotOptions: {
        bar: {
            horizontal: false,
            columnWidth: '55%',
            borderRadius: 8,
            borderRadiusApplication: 'end'
        },
    },
    dataLabels: {
        enabled: false
    },
    stroke: {
        show: true,
        width: 2,
        colors: ['transparent']
    },
    xaxis: {
        categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    },
    yaxis: {
        title: {
            text: 'Cargo Weight (Tons)'
        }
    },
    fill: {
        opacity: 1
    },
    tooltip: {
        y: {
            formatter: function (val) {
                return val + " Tons"
            }
        }
    },
    legend: {
        position: 'top',
        horizontalAlign: 'right',
    }
};

var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();

        
var options = {
    series: [65, 25, 10], 
    chart: {
        width: 450,       
        type: 'pie',
        fontFamily: 'Cairo, sans-serif',    
    },

    colors: [
        '#27ae60', 
        '#2980b9', 
        '#d1d8e0', 
    ],
    // --------------------------------------------------

    labels: ['شحن بري', 'شحن بحري', 'شحن جوي'], 
    
   
    legend: {
        position: 'right', 
        offsetY: 30, 
    },

    responsive: [{
        breakpoint: 480,
        options: {
            chart: {
                width: 200
            },
            legend: {
                position: 'bottom' 
            }
        }
    }]
};

var chart = new ApexCharts(document.querySelector("#chart1"), options);
chart.render();