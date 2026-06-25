const COLORS={smr:'#1e7a48',nuclear:'#3aaa6a',wind:'#378add',solar:'#ba7517',hydro:'#1d9e75',gas:'#e8593c',coal:'#5f5e5a'};
const chartData={
  carbon:{
    label:'全週期碳排放量（g CO₂e / kWh）',
    labels:['SMR','傳統核電','離岸風電','陸域風電','水力發電','太陽能（多晶矽）','天然氣','燃煤'],
    data:[4,12,14,11,24,46,490,820],
    colors:['#1e7a48','#3aaa6a','#378add','#378add','#1d9e75','#ba7517','#e8593c','#5f5e5a'],
    note:'來源：IPCC AR6、美國 NREL LCA 資料庫（2023）。全週期計算包含建設、燃料開採、運轉及退役。'
  },
  death:{
    label:'每兆瓦時死亡率（死亡人數 / TWh）',
    labels:['SMR（預估）','傳統核電','風電','水力發電','太陽能','天然氣','燃油','燃煤'],
    data:[0.02,0.03,0.04,0.02,0.02,0.07,0.18,24.6],
    colors:['#1e7a48','#3aaa6a','#378add','#1d9e75','#ba7517','#e8593c','#e8593c','#5f5e5a'],
    note:'來源：Our World in Data / Ritchie & Roser (2020)。包含職業事故、空氣污染相關死亡。核電事故死亡已納入計算。'
  },
  capacity:{
    label:'容量因子（%）— 實際發電量 / 最大理論發電量',
    labels:['SMR（設計值）','傳統核電','天然氣複循環','水力發電','陸域風電','離岸風電','太陽能'],
    data:[93,92,57,42,34,42,20],
    colors:['#1e7a48','#3aaa6a','#e8593c','#1d9e75','#378add','#378add','#ba7517'],
    note:'來源：IEA、美國 EIA（2022–2023 均值）。容量因子反映電源穩定性，越高代表供電越穩定。'
  },
  land:{
    label:'土地佔用（km² / TWh）',
    labels:['SMR','傳統核電','天然氣','燃煤','水力發電','風電','太陽能（地面型）'],
    data:[0.05,0.1,0.1,0.12,0.3,1.2,0.5],
    colors:['#1e7a48','#3aaa6a','#e8593c','#5f5e5a','#1d9e75','#378add','#ba7517'],
    note:'來源：Our World in Data、Lovering et al. (2022)。SMR 因模組化設計，預估土地佔用比傳統核電更低。'
  },
  cost:{
    label:'均化發電成本 LCOE（美元 / MWh，2023 年估計）',
    labels:['SMR（商業化後預估）','傳統核電（新建）','天然氣複循環','陸域風電','太陽能（公用）','離岸風電','燃煤'],
    data:[80,100,46,35,30,86,68],
    colors:['#1e7a48','#3aaa6a','#e8593c','#378add','#ba7517','#378add','#5f5e5a'],
    note:'來源：Lazard LCOE Analysis v17（2024）、IEA World Energy Outlook 2023。SMR 為商業規模量產後預估值。'
  }
};

let activeChart=null;
function showChart(type){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  event.target.classList.add('active');
  const d=chartData[type];
  document.getElementById('chartNote').textContent=d.note;
  const legend=document.getElementById('chartLegend');
  legend.innerHTML=d.labels.map((l,i)=>`<span><span class="leg-sq" style="background:${d.colors[i]}"></span>${l}</span>`).join('');
  if(activeChart)activeChart.destroy();
  const ctx=document.getElementById('mainChart').getContext('2d');
  activeChart=new Chart(ctx,{
    type:'bar',
    data:{
      labels:d.labels,
      datasets:[{
        label:d.label,
        data:d.data,
        backgroundColor:d.colors,
        borderRadius:6,
        borderSkipped:false
      }]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>`${ctx.parsed.y.toFixed(2)} ${d.label.match(/（([^）]+)）/)?.[1]||''}`}}},
      scales:{
        x:{grid:{display:false},ticks:{font:{size:12},color:'#888780'}},
        y:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{size:11},color:'#888780'},beginAtZero:true}
      }
    }
  });
}
showChart('carbon');document.querySelectorAll('.tab-btn')[0].classList.add('active');

// Radar
(()=>{
  const ctx=document.getElementById('radarChart').getContext('2d');
  new Chart(ctx,{
    type:'radar',
    data:{
      labels:['穩定輸出','低碳排放','安全性','建設速度','土地效率','部署彈性'],
      datasets:[
        {label:'SMR',data:[9.5,9.6,9.0,7.5,8.8,8.5],backgroundColor:'rgba(30,122,72,0.2)',borderColor:'#1e7a48',borderWidth:2,pointBackgroundColor:'#1e7a48'},
        {label:'傳統核電',data:[9.2,9.4,7.5,3.0,7.0,4.0],backgroundColor:'rgba(58,170,106,0.1)',borderColor:'#3aaa6a',borderWidth:1.5,borderDash:[4,4],pointBackgroundColor:'#3aaa6a'},
        {label:'陸域風電',data:[3.5,9.5,9.5,8.0,3.5,8.5],backgroundColor:'rgba(55,138,221,0.1)',borderColor:'#378add',borderWidth:1.5,borderDash:[4,4],pointBackgroundColor:'#378add'},
        {label:'天然氣',data:[8.5,2.5,8.0,9.0,8.0,8.0],backgroundColor:'rgba(232,89,60,0.1)',borderColor:'#e8593c',borderWidth:1.5,borderDash:[4,4],pointBackgroundColor:'#e8593c'}
      ]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      scales:{r:{min:0,max:10,ticks:{display:false,stepSize:2},grid:{color:'rgba(0,0,0,0.08)'},pointLabels:{font:{size:12},color:'#3a3a38'}}},
      plugins:{legend:{position:'bottom',labels:{font:{size:12},color:'#5f5e5a',boxWidth:10,padding:12}}}
    }
  });
})();

// Outlook chart
(()=>{
  const ctx=document.getElementById('outlookChart').getContext('2d');
  new Chart(ctx,{
    type:'bar',
    data:{
      labels:['2025','2027','2030','2033','2036','2040'],
      datasets:[
        {label:'SMR 新增裝機（GWe）',data:[0.7,2.5,12,35,68,120],backgroundColor:'rgba(255,255,255,0.75)',borderRadius:4},
        {label:'傳統核電新增（GWe）',data:[8,12,18,22,25,28],backgroundColor:'rgba(255,255,255,0.3)',borderRadius:4}
      ]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'bottom',labels:{color:'rgba(255,255,255,0.7)',font:{size:11},boxWidth:10,padding:12}}},
      scales:{
        x:{grid:{display:false},ticks:{color:'rgba(255,255,255,0.6)',font:{size:11}}},
        y:{grid:{color:'rgba(255,255,255,0.1)'},ticks:{color:'rgba(255,255,255,0.6)',font:{size:11}},title:{display:true,text:'GWe',color:'rgba(255,255,255,0.5)',font:{size:11}}}
      }
    }
  });
})();