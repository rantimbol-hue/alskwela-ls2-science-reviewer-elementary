/* Science stimuli v4.1.4
   Original diagrams for the quiz and report, drawn from top-left coordinates.
   The star patterns are schematic renditions based on IAU OAE star charts.
   See the Elementary LS2 Science audit for the reference links. */
globalThis.ls2ScienceFigures = (() => {
  const width = 320;
  const ink = '#182837';
  const blue = '#22678b';
  const pale = '#eaf3f8';
  const navy = '#172c49';
  const green = '#487e42';
  const lightGreen = '#84af59';
  const gold = '#ebb347';
  const amber = '#a94725';
  const brown = '#805d47';
  const white = '#ffffff';

  function figure(height, description, draw) {
    return {width, height, description, draw};
  }

  function ellipse(path, x, y, rx, ry, style) {
    path(Array.from({length:36}, (_, i) => {
      const angle = i * Math.PI / 18;
      return [x + rx * Math.cos(angle), y + ry * Math.sin(angle)];
    }), {...style, closed:true});
  }

  function disk(path, x, y, radius, fill) {
    ellipse(path, x, y, radius, radius, {fill});
  }

  function arrow(path, route, stroke = blue, weight = 2.5) {
    const [x,y] = route.at(-1);
    const [fromX,fromY] = route.at(-2);
    const angle = Math.atan2(y - fromY, x - fromX);
    const wings = [-0.65,0.65].map(offset => [
      x - 8 * Math.cos(angle + offset), y - 8 * Math.sin(angle + offset),
    ]);
    path(route, {stroke, weight});
    path([wings[0],[x,y],wings[1]], {stroke, weight});
  }

  function table(title, intro, starts, headings, rows) {
    const description = title + '. ' + intro + ' ' + rows.map(row =>
      row.map((value, i) => headings[i] + ': ' + value).join(', ')).join('; ') + '.';
    return figure(79 + rows.length * 27, description, ({box,label}) => {
      label(title, 14, 22, 16, true);
      label(intro, 14, 39, 11);
      [headings,...rows].forEach((row, index) => {
        const y = 45 + index * 27;
        box(13, y, 294, 26, index === 0 ? blue : index % 2 ? pale : '#f4f8fb');
        row.forEach((value, i) => label(value, starts[i], y + 17, 11, index === 0, index === 0 ? white : ink));
      });
    });
  }

  function timeline(title, stages) {
    const step = 296 / stages.length;
    return figure(123, title + '. From left to right: ' + stages.map(([name]) => name).join(', ') + '.', ({box,label,path}) => {
      label(title, 14, 23, 16, true);
      box(12, 32, 296, 78, pale);
      stages.forEach(([name,draw], i) => {
        const x = 12 + step * (i + 0.5);
        draw(path, x, 66);
        label(name, x - name.length * 2.7, 101, 11, true);
        if (i + 1 < stages.length) {
          arrow(path, [[x + step / 2 - 10,64],[x + step / 2 + 9,64]]);
        }
      });
    });
  }

  function sprout(path, x, y, size = 1) {
    path([[x-18,y+16],[x+18,y+16]], {stroke:brown, weight:3});
    path([[x,y+15],[x,y-size*15]], {stroke:green, weight:2.5});
    ellipse(path, x-7, y-size*5, 7, 3, {fill:lightGreen});
    ellipse(path, x+7, y-size*10, 7, 3, {fill:green});
  }

  function globe(path, x, y, size, darkRight = true) {
    disk(path, x, y, size, '#83b8d8');
    const rightHalf = Array.from({length:19}, (_, i) => {
      const angle = -Math.PI / 2 + i * Math.PI / 18;
      return [x + Math.cos(angle) * size, y + Math.sin(angle) * size];
    });
    if (darkRight) path(rightHalf, {fill:navy, closed:true});
  }

  function lamp({box,label,path}, x, y, end) {
    box(x, y - 9, 28, 18, navy);
    path([[x+24,y-8],[x+36,y-15],[x+36,y+15],[x+24,y+8]], {fill:navy, closed:true});
    [-9,0,9].forEach(offset => arrow(path, [[x+41,y+offset],[end,y+offset]], amber, 1.5));
  }

  function starField(description, edges, stars, focus, caption) {
    return figure(170, description, ({box,label,path}) => {
      box(12, 10, 296, 135, navy);
      edges.forEach(route => path(route.map(i => stars[i]), {stroke:'#7296b5', weight:1}));
      stars.forEach(([x,y], i) => disk(path, x,y, focus.includes(i) ? 3.6 : 2.6, focus.includes(i) ? '#ffe4a0' : white));
      label(caption, 16, 161, 11);
    });
  }

  function volcano(surfaceFlow) {
    return figure(151, surfaceFlow ?
      'Volcano diagram. Molten rock has emerged from the crater and is flowing down the outside slope.' :
      'Volcano cross-section. Molten rock is rising in the vent beneath the surface. No molten rock has reached the surface.',
    ({box,label,path}) => {
      box(12, 9, 296, 121, pale);
      path([[27,116],[76,87],[119,48],[147,26],[157,39],[169,28],[203,58],[242,87],[290,116]], {fill:brown, closed:true});
      if (surfaceFlow) {
        path([[161,34],[182,49],[201,66],[221,78],[241,93],[266,106]], {stroke:'#f0773e', weight:7});
        label('Molten rock flow', 187, 33, 12, true);
        arrow(path, [[251,38],[242,63],[220,74]]);
      } else {
        ellipse(path, 155, 103, 30, 11, {fill:'#f0773e'});
        path([[155,102],[155,71],[157,55]], {stroke:'#f0773e', weight:10});
        arrow(path, [[155,93],[156,57]], ink, 1.6);
        label('Ground surface', 202, 30, 12, true);
        arrow(path, [[237,35],[223,62],[213,66]]);
      }
      label(surfaceFlow ? 'Volcano during an eruption' : 'Molten rock rising below the surface', 16, 145, 11);
    });
  }

  function additionalFigures(){
    const navy='#142e49',blue='#185e87',sky='#e6f3fa',teal='#086657',mint='#daf3e9',gold='#ffca59',
      sand='#fff3d6',brown='#92512f',white='#ffffff',orange='#bc4227',water='#65c3de';
    const poly=(g,p,fill)=>g.path(p,{fill,closed:true});
    const line=(g,p,stroke=navy,weight=2)=>g.path(p,{stroke,weight});
    function oval(g,x,y,w,h,fill){
      poly(g,Array.from({length:32},(_,i)=>[x+w*Math.cos(i*Math.PI/16),y+h*Math.sin(i*Math.PI/16)]),fill);
    }
    function lines(g,a,x,y,size=15,gap=21,b=false,c=navy){
      a.forEach((s,i)=>g.label(s,x,y+gap*i,size,b,c));
    }
    function panel(title,height,paint,bg=sky,bar=navy){
      return {width:320,height,draw(g){g.box(0,0,320,height,bg);g.box(0,0,320,34,bar);
        g.label(title,12,23,16,true,white);paint(g)}};
    }
    function pair(title,label1,label2,a,b){
      const offset=label1==='Website A'?0:68;
      return panel(title,161+offset,g=>{
        [a,b].forEach((r,i)=>{
          const x=6+i*157;
          g.box(x,41,151,113+offset,white);
          g.box(x,41,151,32,teal);
          g.label(i?label2:label1,x+9,63,15,true,white);
          lines(g,r,x+9,95+offset,14,21);
        });
        if(label1==='Metal spoon'){
          line(g,[[28,125],[74,119],[117,98]],blue,7);
          oval(g,121,96,21,13,blue);oval(g,122,95,15,9,water);
          g.box(201,101,74,36,clay);oval(g,238,101,43,19,clay);
          g.box(206,102,64,30,light);oval(g,238,102,37,15,light);
          for(const [x,y] of [[222,107],[231,113],[250,99],[257,118]])oval(g,x,y,7,5,leaf);
        }else if(label1==='Ice in a glass'){
          g.box(47,83,65,54,sky);glass(g,47,83,65,54,23);
          g.box(72,98,21,21,'#a4e3f6');g.box(52,103,17,17,'#a4e3f6');
          poly(g,[[182,105],[211,115],[245,113],[278,92],[284,81],[287,101],[270,125],[241,136],[206,133]],gold);
          for(const x of [211,221,237,248,261,275])oval(g,x,124-(x>248?15:0),5,4,brown);
          line(g,[[282,91],[288,80]],brown,5);
        }else if(label1==='Mosquito larvae'){
          g.box(13,89,137,49,sky);g.box(13,89,137,2,blue);
          for(const x of [32,72,112]){
            line(g,[[x,89],[x+11,101],[x+6,114],[x+12,122]],brown,3);
            oval(g,x+12,122,5,5,brown);
          }
          g.box(172,129,133,9,lime);
          for(const x of [208,219,250,260])g.box(x,111,5,21,navy);
          oval(g,234,104,38,17,navy);oval(g,272,113,13,14,navy);
          line(g,[[261,105],[250,100],[245,92],[256,97],[269,100],[284,96],[287,87]],blue,3);
          oval(g,278,110,2,2,white);line(g,[[202,97],[191,106],[188,120]],navy);
        }
      });
    }
    function warning(title,area,rows){
      return panel('PRACTICE BULLETIN',241,g=>{
        weather(g,title);
        poly(g,[[14,91],[37,48],[60,91]],gold);
        g.label('!',33,83,25,true,navy);
        g.label(title,71,66,18,true,navy);
        g.label(area,71,88,13,true,orange);
        g.box(14,103,292,1,brown);
        lines(g,rows,14,129,15,21);
      },sand,navy);
    }
    function meter(value,location){
      return panel('Outdoor thermometer',161,g=>{
        oval(g,44,129,18,18,navy);g.box(35,46,18,84,navy);
        oval(g,44,129,13,13,orange);g.box(40,50,8,70,white);g.box(40,72,8,55,orange);
        for(let i=0;i<6;i++)g.box(57,53+i*10,i%2?9:16,2,blue);
        g.box(94,52,204,62,navy);
        if(value==='33°C'){
          g.label('33',133,98,40,true,white);oval(g,186,73,6,6,white);oval(g,186,73,3,3,navy);
          g.label('C',197,98,40,true,white);
        }else g.label(value,130,98,40,true,white);
        g.label(location,91,140,14,true);
      });
    }
    function glass(g,x,y,w,h,fillLevel){
      g.box(x,y,w,h,white);g.box(x+2,y+h-fillLevel,w-4,fillLevel-1,water);
      line(g,[[x,y],[x,y+h],[x+w,y+h],[x+w,y]]);
    }
    function mixtures(stones){
      return panel('Two samples',185,g=>{
        [34,195].forEach(x=>glass(g,x,51,90,77,54));
        for(let i=0;i<(stones?5:32);i++)oval(g,43+i*17%73,120-(i%3)*(stones?5:2),stones?8:3,stones?6:3,stones?brown:gold);
        g.label(stones?'Stones in water':'Sand in water',24,155,15,true);
        lines(g,['Salt dissolved','in water'],193,151,15,19,true);
      });
    }
    function drop(a,b,caption,bottles=false){
      return panel('Same release height',167,g=>{
        line(g,[[17,105],[302,105]],blue,1);
        [75,240].forEach((x,i)=>{
          if(bottles){
            g.box(x-19,59,38,45,i?water:white);
            line(g,[[x-19,104],[x-19,59],[x-9,52],[x-9,45],[x+9,45],[x+9,52],[x+19,59],[x+19,104],[x-19,104]]);
            g.box(x-10,41,20,8,navy);
          }else{
            oval(g,x,83,21,21,i?navy:blue);oval(g,x-6,76,6,6,water);
          }
        });
        g.label(a,14,126,14,true);g.label(b,182,126,14,true);g.label(caption,14,155,14);
      });
    }
    function surface(car){
      return panel(car?'Same car and starting push':'Same block and similar pushes',179,g=>{
        for(const i of [0,1]){
          const y=81+i*69;
          g.box(9,y,302,10,i?brown:blue);
          if(i)for(let x=10;x<308;x+=9)poly(g,[[x,y],[x+4,y-5],[x+8,y]],brown);
          const x=33;
          if(car){
            poly(g,[[x,y-6],[x,y-23],[x+15,y-23],[x+27,y-35],[x+51,y-35],[x+64,y-23],[x+78,y-20],[x+78,y-6]],orange);
            for(const dx of [17,61])oval(g,x+dx,y-7,7,7,navy);
          }else g.box(x,y-33,60,32,gold);
          line(g,[[122,y-18],[163,y-18],[156,y-24],[163,y-18],[156,y-12]],teal,3);
          g.label((car?['Smooth tile','Rough carpet']:['Smooth table','Rough floor'])[i],181,y-13,15,true);
        }
      });
    }
    const leaf='#438552',lime='#97bf50',clay='#b37448',light='#ffecd1',rose='#bd5571';
    function sun(g,x,y){
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        line(g,[[x+19*Math.cos(a),y+19*Math.sin(a)],[x+24*Math.cos(a),y+24*Math.sin(a)]],gold,3);
      }
      oval(g,x,y,15,15,gold);
    }
    function pechay(g,x,y,k=1){
      const pt=(u,v)=>[x+k*u,y+k*v];
      for(const [dx,h,size,col] of [[0,62,23,teal],[-40,35,23,leaf],[41,37,23,leaf],[-19,44,18,lime],[21,47,18,teal],[0,27,14,leaf]]){
        const [a,b]=pt(dx,-h);
        oval(g,a,b,size*k,size*k,col);
        line(g,[pt(0,0),pt(dx*.6,-h*.45),pt(dx,-h)],'#d5e8ab',5*k);
        line(g,[pt(dx,-h),pt(dx*1.1,-h-size*.7)],'#d5e8ab',1.6*k);
        for(const d of [-1,1])line(g,[pt(dx,-h),pt(dx+size*.55*d,-h-size*.34)],'#d5e8ab',1.6*k);
      }
      for(const dx of [-34,-18,0,20,34]){
        const end=44-Math.abs(dx)*.48;
        line(g,[pt(0,0),pt(dx*.55,13),pt(dx,end)],sand,1.7*k);
        line(g,[pt(dx*.55,13),pt(dx*.55+7,22)],sand,k);
      }
    }
    function garden(worms){
      return panel(worms?'Vegetable garden':'School garden',221,g=>{
        sun(g,42,66);g.label('Sunlight',73,71,14,true);
        g.box(0,135,320,86,brown);
        for(let i=0;i<42;i++)oval(g,i*37%320,142+i*31%72,2.4,1.6,clay);
        pechay(g,178,136);
        g.label('Pechay',244,89,14,true);line(g,[[240,92],[221,103]]);
        oval(g,58,144,46,8,water);
        for(const x of [35,61,87]){
          poly(g,[[x,103],[x-5,115],[x+5,115]],blue);oval(g,x,115,5,5,blue);
        }
        g.label(worms?'Soil moisture':'Water',13,96,14,true);
        if(worms){
          line(g,[[202,176],[211,170],[224,174],[230,184],[245,186],[255,178],[264,181]],'#ffb08c',6);
          g.label('Worms',215,209,14,true,white);
        }else{
          for(const x of [218,254,290]){
            for(const d of [-1,1])for(const t of [-1,0,1])line(g,[[x,152],[x+t*7,152+d*6],[x+t*9,152+d*9]],ink,1.6);
            for(const [dx,r] of [[-7,5],[1,3],[7,4]])oval(g,x+dx,152,r,r,ink);
            line(g,[[x+9,150],[x+14,145]],ink,1.6);
          }
          g.label('Ants',241,186,14,true,white);
        }
        g.label('Soil',17,198,15,true,white);
      });
    }
    function fish(g,x,y){
      poly(g,[[x-23,y],[x-46,y-16],[x-42,y],[x-46,y+16]],blue);
      poly(g,[[x-22,y-10],[x-16,y-23],[x+16,y-16],[x+24,y-5]],navy);
      oval(g,x,y,33,17,blue);
      for(const dx of [-15,-5,5])line(g,[[x+dx,y-12],[x+dx+4,y],[x+dx,y+11]],water,2);
      oval(g,x+21,y-4,4,4,white);oval(g,x+22,y-4,2,2,navy);
      poly(g,[[x+10,y+2],[x-3,y+12],[x+2,y+3]],gold);
    }
    function algae(g,x,y){
      for(const t of [-1,0,1])line(g,[[x,y],[x+t*10-3,y-13],[x+t*14+2,y-25],[x+t*15,y-37]],teal,5);
    }
    function pond(){
      return panel('Pond observations',215,g=>{
        sun(g,47,64);g.label('Sunlight',80,69,14,true);
        g.box(0,96,320,119,'#aae1eb');
        for(let x=0;x<320;x+=40)line(g,[[x,96],[x+10,93],[x+30,99],[x+40,96]],blue,2);
        g.label('Water',245,120,14,true);
        fish(g,128,141);g.label('Fish',114,180,14,true);
        for(const x of [24,55])algae(g,x,197);
        g.label('Algae',19,145,14,true);
        for(const [x,y,r,c] of [[225,191,30,'#647683'],[281,185,36,'#52677a'],[255,200,22,'#84959e']])oval(g,x,y,r,r*.59,c);
        g.label('Rocks',233,152,14,true);
      });
    }
    function pet(g,x,y,cat,fur,patch){
      // The same silhouette keeps differences in coat pattern easy to see.
      for(const d of [-1,1]){
        if(cat)poly(g,[[x+d*10,y-16],[x+d*29,y-34],[x+d*29,y+1]],fur);
        else oval(g,x+d*27,y,11,24,patch);
      }
      oval(g,x,y+1,31,25,fur);
      oval(g,x-13,y-7,11,13,patch);
      for(const d of [-1,1]){
        oval(g,x+d*12,y-4,3,4,navy);
        if(cat)for(const t of [-1,1])line(g,[[x+13*d,y+8],[x+36*d,y+8+t*5]],navy,1);
      }
      oval(g,x,y+10,12,9,light);oval(g,x,y+6,5,3,navy);
      line(g,[[x-5,y+12],[x,y+10],[x+5,y+12]],navy,1.3);
    }
    function hen(g,x,y){
      line(g,[[x,y+9],[x,y+26],[x+8,y+26]],brown,3);
      poly(g,[[x-16,y],[x-42,y-26],[x-39,y-4],[x-32,y+6]],teal);
      oval(g,x,y-2,29,20,clay);oval(g,x-5,y,18,11,brown);
      line(g,[[x-17,y-1],[x-5,y+4],[x+7,y-1]],gold);
      for(const dx of [17,24,31])oval(g,x+dx,y-36,5,6,orange);
      oval(g,x+24,y-24,15,15,clay);oval(g,x+29,y-27,2.7,2.7,navy);
      poly(g,[[x+37,y-27],[x+51,y-22],[x+37,y-19]],gold);
      oval(g,x+37,y+17,8,11,'#e9dec5');
    }
    function gecko(g,x,y){
      line(g,[[x-12,y],[x-28,y+7],[x-43,y+4],[x-53,y-9],[x-49,y-18]],leaf,5);
      for(const d of [-1,1])for(const t of [-1,1]){
        const a=x+19*t,b=y+19*d;
        line(g,[[x+10*t,y],[a+6*t,b-7*d],[a,b]],teal,4);
        for(const dx of [-5,0,5])line(g,[[a,b],[a+dx,b+6*d]],teal,2);
      }
      oval(g,x,y,26,11,leaf);oval(g,x+29,y,15,11,leaf);
      for(const d of [-1,1])oval(g,x+31,y+7*d,3,3,navy);
      for(const dx of [-13,-3,7,17])oval(g,x+dx,y,3,3,lime);
    }
    function animalPair(n){
      const data={
        10:['Coat patterns','Mother','Puppy',['Similar markings'],['Similar markings']],
        14:['Animal observations','Animal 1','Animal 2',['Feathers and beak','Lays eggs with','hard shells'],['Fur and lungs','Produces milk','for its young']],
        40:['Kittens from the same parents','Kitten 1','Kitten 2',['Light fur'],['Dark fur']],
        44:['How the animals breathe','Tilapia','Adult frog',['Gills in water'],['Lungs and','moist skin']],
        74:['Animal traits','Gecko','Cat',['Scaly skin','Lays eggs'],['Fur','Feeds milk to','its young']]
      }[n];
      const h=Math.max(data[3].length,data[4].length)*19+158;
      return panel(data[0],h,g=>{
        for(const i of [0,1]){
          const x=6+i*157;
          g.box(x,41,151,h-48,white);
          g.label(data[i+1],x+11,63,15,true,teal);
          lines(g,data[i+3],x+9,156,14,19);
        }
        if(n===14)hen(g,75,108);
        if(n===74)gecko(g,81,104);
        if(n===44){
          fish(g,85,107);oval(g,239,107,33,19,leaf);
          for(const x of [222,256]){oval(g,x,91,10,10,leaf);oval(g,x,91,5,5,white);oval(g,x,91,3,3,navy)}
          line(g,[[220,109],[239,115],[258,109]],navy);
        }else{
          if(n===10||n===40)pet(g,80,104,n===40,'#f3ce8b',clay);
          pet(g,237,104,n!==10,n===40?'#8799b0':'#f3ce8b',n===40?'#5b7088':clay);
        }
      });
    }
    function cell(g,x,y){
      oval(g,x,y,24,24,rose);oval(g,x,y,20,20,'#ffd1bf');oval(g,x+2,y-1,8,8,rose);
      for(const [u,v] of [[-9,-9],[12,5],[-5,12]])oval(g,x+u,y+v,2,2,white);
    }
    function sperm(g,x,y){
      line(g,[[x+8,y],[x+17,y-1],[x+27,y-7],[x+36,y-7],[x+54,y+5],[x+64,y+6],[x+77,y-2]],blue,2);
      oval(g,x,y,11,7,blue);oval(g,x-4,y-1,4,4,water);
    }
    function health(male){
      return panel(male?'Health lesson   /   Male system':'Science poster   /   Reproduction',209,g=>{
        if(!male){
          lines(g,['The reproductive system makes','special cells for reproduction.'],14,59,16,21,true);
          cell(g,78,122);sperm(g,199,122);
          g.label('Egg cell',50,167,15,true,navy);g.label('Sperm cell',195,167,15,true,navy);
        }else{
          g.label('Male reproductive system',12,59,19,true,navy);
          g.box(14,74,292,98,white);
          for(let i=0;i<3;i++)sperm(g,35+21*(i%2),95+i*27);
          lines(g,['Sperm cells','(enlarged view)'],159,117,16,22,true,blue);
        }
        g.label('Schematic   /   Not to scale',14,197,12,false,teal);
      },mint,teal);
    }
    function weather(g,title){
      g.box(0,161,320,80,'#cde5ee');
      const ash=/ashfall|Volcano/.test(title);
      if(ash||title==='Storm advisory'){
        poly(g,[[0,239],[89,179],[118,179],[201,239]],ash?brown:leaf);
        poly(g,[[104,239],[211,174],[320,239]],ash?clay:teal);
        if(ash){
          for(let i=0;i<7;i++)oval(g,109+i*18,171+i%2*4,20,7,'#687c90');
          for(let i=0;i<20;i++)oval(g,124+(i*41)%186,186+i*17%41,2,2,navy);
        }else for(let i=0;i<32;i++)line(g,[[12+i*27%307,164+13*i%43],[6+i*27%307,175+13*i%43]],blue);
      }else{
        for(const y of [172,186,200])line(g,[[78,y],[158,y],[165,y-4],[162,y-9],[153,y-9]],blue);
        line(g,[[46,236],[43,214],[35,195],[24,184]],brown,6);
        for(const a of [0,1,2,3])poly(g,[[24,185],[8+16*a,166+6*a],[11+17*a,179+6*a]],teal);
      }
      for(const x of [201,254]){
        g.box(x,210,39,31,white);g.box(x+6,218,10,23,navy);g.box(x+23,218,10,10,water);
        poly(g,[[x-6,210],[x+19,191],[x+45,210]],orange);
      }
      g.box(0,235,320,6,ash||title==='Storm advisory'?brown:blue);
      if(!ash&&title!=='Storm advisory'){
        for(let i=0;i<10;i++)oval(g,16+32*i,235,17,6,blue);
      }
    }
    function flower(g,x,y){
      for(let j=0;j<6;j++)oval(g,x+16*Math.cos(j*Math.PI/3),y+16*Math.sin(j*Math.PI/3),12,12,rose);
      oval(g,x,y,11,11,gold);
    }
    const displays=[
      [5,pair('Two changes','Metal spoon','Bread',['Bends slightly'],['Develops mold','after several days'])],
      [10,animalPair(10)],
      [13,panel('What the tilapia eats',176,g=>{
        fish(g,70,100);algae(g,179,129);
        for(const y of [76,102,124]){
          oval(g,264,y,9,5,orange);line(g,[[258,y],[247,y-6],[247,y+6],[258,y]],orange);
        }
        g.label('Tilapia',43,155,14,true);g.label('Small plants',136,155,14,true);g.label('Tiny animals',227,155,14,true);
      })],
      [15,garden(false)],
      [40,animalPair(40)],
      [42,panel('At the market',165,g=>{
        for(let i=0;i<4;i++)line(g,[[22+i*11,120],[40+i*11,57]],leaf,7);
        for(let i=0;i<3;i++)oval(g,133+i*22,86,16,31,i===1?teal:leaf);
        for(let i=0;i<2;i++){
          const x=245+33*i;
          poly(g,[[x-14,69],[x+14,69],[x-6,127]],orange);
          line(g,[[x-9,49],[x,70],[x+9,49]],leaf,5);
        }
        g.label('Kangkong',14,151,14,true);g.label('Pechay',130,151,14,true);g.label('Carrots',239,151,14,true);
      })],
      [43,panel('A bee visits a flower',200,g=>{
        line(g,[[94,95],[94,139]],leaf,6);flower(g,94,98);
        oval(g,171,70,16,21,white);oval(g,195,72,16,20,white);
        oval(g,184,96,34,18,gold);oval(g,151,95,13,13,navy);oval(g,146,91,3,3,white);
        for(const x of [175,192])g.box(x,80,7,32,navy);
        line(g,[[143,100],[111,102]],navy);
        for(let i=0;i<5;i++)oval(g,147+i*7,114+i%2*5,4,4,clay);
        lines(g,['The bee collects nectar. The flower','may receive pollen from the bee.'],17,158,15,22);
      })],
      [45,pond()],
      [55,panel('Volcanic eruption',202,g=>{
        poly(g,[[14,170],[131,99],[163,99],[301,170]],brown);
        for(let i=0;i<8;i++)oval(g,147+i*12,94-i*5,12+i*3,9+i,'#637686');
        for(let i=0;i<18;i++)oval(g,51+i*47%211,50+i*17%63,3,3,navy);
        g.label('Fine ash and pieces of rock in the air',16,192,15,true);
      })],
      [67,panel('A dry mixture',170,g=>{
        oval(g,160,97,143,49,gold);
        for(let i=0;i<55;i++)oval(g,60+37*i%204,71+i*23%56,5,2,white);
        for(const x of [78,144,211]){
          line(g,[[x,79],[x+27,120]],navy,4);line(g,[[x-8,84],[x+8,74]],navy,5);
        }
        g.label('Iron nails, rice grains and fine sand',25,161,15,true);
      })],
      [69,health(true)],
      [72,panel('Orchid on a tree',203,g=>{
        g.box(57,34,64,108,brown);line(g,[[94,132],[142,113],[205,110]],brown,19);
        line(g,[[133,108],[158,81],[189,79]],leaf,5);oval(g,147,99,23,8,leaf);flower(g,199,76);
        for(let i=0;i<3;i++)line(g,[[139,106],[97,98+i*8],[79,111+i*8]],light);
        lines(g,['The tree supports the orchid.','The orchid gets no food from the tree.'],14,162,15,21);
      })],
      [73,pair('Habitats','Mosquito larvae','Carabao',['Grow in','standing water'],['Graze in','grassy fields'])],
      [75,garden(true)],
      [2,panel('Online advertisement',151,g=>{
        g.box(12,47,296,91,white);g.label('NEW WATER GADGET',23,72,17,true,teal);
        lines(g,['“Cleans any dirty water','instantly!”'],23,102,20,24,true);
      })],
      [3,panel('Grocery shelf',179,g=>{
        poly(g,[[98,44],[222,44],[205,62],[241,85],[249,165],[71,165],[79,85],[115,62]],gold);
        g.box(110,59,99,6,brown);g.box(91,87,138,65,white);
        g.label('RICE',132,111,22,true,teal);g.label('Mass   5 ___',107,139,19,true);
      })],
      [6,panel('Water transfer',173,g=>{
        glass(g,37,47,55,85,62);line(g,[[113,87],[165,87],[157,79],[165,87],[157,95]],teal,3);
        poly(g,[[181,80],[303,80],[280,132],[204,132]],white);
        line(g,[[181,80],[204,132],[280,132],[303,80]]);
        g.label('200 mL of water',10,157,14,true);g.label('Wide bowl',205,157,14,true);
      })],
      [7,mixtures(false)],
      [9,health(false)],
      [12,panel('Pechay plant',208,g=>{
        g.box(0,140,320,68,brown);pechay(g,140,140);
        g.label('Leaves',227,79,15,true);line(g,[[222,83],[185,99]]);
        g.label('Roots',218,179,15,true,white);line(g,[[211,174],[163,162]],white);
        g.label('Soil',18,184,15,true,white);
      })],
      [14,animalPair(14)],
      [18,surface(true)],
      [19,drop('Crumpled paper ball','Metal ball','Released together. Very little air resistance.')],
      [22,meter('33°C','Learning center, afternoon')],
      [23,warning('Tropical cyclone','Flood-prone community',['Strong winds expected.','Flooding is possible.'])],
      [26,warning('Volcano alert','Community near a volcano',['Scientists report a higher eruption risk.','Local officials announce an evacuation.'])],
      [32,pair('New energy-saving lamp','Website A','Website B',['“Try the new','lamp.”'],['“Keep your','current lamp.”'])],
      [33,meter('29 ___','Outside')],
      [35,pair('Changes over time','Ice in a glass','Banana',['Melts into','liquid water'],['Turns brown','and spoils after','several days'])],
      [36,panel('Pumping air into a balloon',175,g=>{
        oval(g,75,108,39,9,orange);oval(g,232,88,44,48,orange);
        for(const [x,y] of [[75,115],[232,135]])poly(g,[[x,y-3],[x-6,y+7],[x+6,y+7]],brown);
        line(g,[[126,93],[167,93],[158,85],[167,93],[158,101]],teal,3);
        g.label('Before',51,160,15,true);g.label('After',214,160,15,true);
      })],
      [37,mixtures(true)],
      [44,animalPair(44)],
      [48,surface(false)],
      [49,drop('Empty bottle','Full water bottle','Bottles have similar shapes and sizes.',true)],
      [52,panel('Wind vane',188,g=>{
        g.box(156,64,8,95,navy);g.box(102,99,116,4,navy);
        g.label('W',80,106,16,true);g.label('E',226,106,16,true);
        poly(g,[[255,44],[229,59],[229,67],[255,83]],teal);
        g.box(88,60,145,6,teal);poly(g,[[94,47],[62,63],[94,79]],teal);
        g.label('The pointer faces into the wind.',52,182,14,true);
      })],
      [53,warning('Storm advisory','Mountain community',['Heavy rain near the village.','Landslides have occurred here before.'])],
      [56,warning('Light ashfall','Town bulletin',['Local officials advise residents','to stay indoors.'])],
      [63,panel('Food package',171,g=>{
        g.box(8,38,304,127,gold);g.box(8,42,304,3,brown);g.box(8,155,304,3,brown);
        g.box(15,47,290,88,white);g.label('Nutrition Facts',25,77,22,true);
        g.box(24,85,270,5,navy);g.label('Iron',25,117,18,true);g.label('8 mg per serving',144,117,17,true);
      })],
      [66,panel('Ice on a plate',161,g=>{
        for(const x of [74,240])oval(g,x,106,65,21,white);
        g.box(52,58,45,48,water);poly(g,[[52,58],[65,46],[110,46],[97,58]],'#abdfea');
        poly(g,[[97,58],[110,46],[110,94],[97,106]],blue);oval(g,240,105,43,12,water);
        g.label('At first',50,148,15,true);g.label('Later',220,148,15,true);
      })],
      [74,animalPair(74)],
      [79,drop('Light ball','Heavy ball','Released together in almost no air.')],
      [83,warning('Typhoon approaching','Coastal barangay',['The advisory warns of dangerous','storm surge along the coast.'])],
      [86,warning('Ashfall near a volcano','Community update',['Ash is falling on roofs. Officials','have not ordered an evacuation.'])]
    ];
    const descriptions={
      "2": "A learner reads an online claim that a new gadget can clean any dirty water instantly.",
      "3": "A bag of rice has a mass of 5 ___.",
      "5": "A metal spoon can be bent slightly, while bread develops mold after several days.",
      "6": "A learner pours 200 mL of water from a narrow glass into a wide bowl.",
      "7": "A household has sand mixed with water and salt dissolved in another cup of water.",
      "9": "A school poster explains that the reproductive system produces special cells needed for reproduction. The poster shows an egg cell and a sperm cell.",
      "10": "A puppy has a coat pattern similar to its mother.",
      "12": "A pechay plant has broad green leaves and roots in the soil.",
      "13": "A tilapia eats small aquatic plants and tiny animals.",
      "14": "Animal 1 is a hen with feathers and a beak. It lays hard-shelled eggs. Animal 2 is a cat with fur and lungs. It produces milk for its young.",
      "15": "A school garden contains ants, pechay, sunlight, soil, and water.",
      "18": "A toy car rolls on smooth tile and then on rough carpet using the same starting push.",
      "19": "A crumpled paper ball and a metal ball are released at the same time from equal height. Air resistance is made very small.",
      "22": "A thermometer outside the learning center reads 33°C in the afternoon.",
      "23": "A tropical cyclone warning announces strong winds and possible flooding.",
      "26": "A family lives near an active volcano. Scientists report an increased chance of eruption, and local officials announce an evacuation.",
      "32": "Website A suggests trying the new energy-saving lamp. Website B suggests keeping the current lamp.",
      "33": "Outdoor thermometer reading 29, followed by a blank for the unit.",
      "35": "A learner observes that ice melts in a glass, while a banana turns brown and spoils over several days.",
      "36": "Air is pumped into a balloon that was almost flat.",
      "37": "A learner observes salt fully dissolved in water and stones mixed with water. Only the stones remain visible as separate pieces.",
      "40": "Two kittens from the same parents have different fur colors.",
      "42": "A cook buys kangkong stems, pechay leaves, and carrots from the market.",
      "43": "A bee collects nectar from a flower. The flower may also receive pollen carried by the bee.",
      "44": "A tilapia uses gills in water, while a frog can use lungs and moist skin as an adult.",
      "45": "A pond contains fish, algae, water, sunlight, and rocks.",
      "48": "A learner slides the same wooden block across a smooth table and a rough floor using similar force.",
      "49": "An empty bottle and a bottle full of water are dropped from the same height. Their size and shape are similar.",
      "52": "Wind vane pointing west. The pointer faces into the wind.",
      "53": "A storm advisory reports heavy rain near a mountain community where landslides have occurred before.",
      "55": "A volcano releases fine ash and fragments of rock into the air during an eruption.",
      "56": "A light ashfall begins in a town, and officials advise residents to stay indoors.",
      "63": "A food package lists iron as 8 mg per serving.",
      "66": "A block of ice is placed on a plate and slowly becomes liquid water.",
      "67": "A family has a mixture containing iron nails, dry rice, and fine sand.",
      "69": "Health lesson on the male reproductive system. Enlarged view of three sperm cells.",
      "72": "A learner sees an orchid growing on a tree trunk for support, not drawing food directly from the tree.",
      "73": "Mosquito larvae grow in standing water while carabao graze in grassy fields.",
      "74": "A learner compares a gecko and a cat. The gecko has scaly skin and lays eggs, while the cat has fur and feeds milk to its young.",
      "75": "In a vegetable garden, sunlight, soil moisture, worms, and pechay all influence growth.",
      "79": "Two balls, one light and one heavy, are dropped together in a chamber with almost no air.",
      "83": "A typhoon approaches a coastal barangay. An advisory warns about dangerous storm surge.",
      "86": "Residents near an erupting volcano see ash falling onto the roofs of houses."
    };
    return displays.map(([n,f])=>['LS2S-ELEM-'+String(n).padStart(3,'0'),{...f,description:descriptions[n]}]);
  }

  return new Map([
    ...additionalFigures(),
    ['LS2S-ELEM-004', table('Two Pechay Investigations', 'Question: Does sunlight affect growth?', [21,101,206],
      ['Factor','Group 1','Group 2'], [['Pots','Same size','Sizes vary'],['Soil','Same soil','Soils vary'],
        ['Sunlight','Varies','Varies'],['Trials','Three','Not stated']])],
    ['LS2S-ELEM-011', timeline('Butterfly Life Cycle', [
      ['Egg',(p,x,y)=>{ellipse(p,x,y+8,16,5,{fill:green});disk(p,x,y,5,gold);}],
      ['Caterpillar',(p,x,y)=>[-14,-7,0,7,14].forEach((dx,i)=>disk(p,x+dx,y-(i%2)*3,5,green))],
      ['Pupa',(p,x,y)=>{p([[x-13,y-15],[x+13,y-15],[x,y-15],[x,y-10]],{stroke:brown,weight:2});ellipse(p,x,y+1,7,12,{fill:green});}],
      ['Adult',(p,x,y)=>{ellipse(p,x-9,y,10,12,{fill:gold});ellipse(p,x+9,y,10,12,{fill:gold});ellipse(p,x,y,3,12,{fill:ink});}],
    ])],
    ['LS2S-ELEM-021', figure(147, 'A sloping wooden board leads from the ground to the truck bed. A heavy sack is moved up the board.',
      ({box,label,path})=>{
        box(14,116,292,3,brown);
        box(177,48,102,39,blue);
        box(279,61,25,42,navy);
        box(182,83,121,20,navy);
        [202,279].forEach(x=>disk(path,x,107,11,ink));
        path([[37,116],[177,81]],{stroke:brown,weight:6});
        ellipse(path,105,85,16,12,{fill:gold});
        arrow(path,[[77,65],[142,49]]);
        label('Truck bed',196,70,12,true,white);
        label('Wooden board',16,139,12);
      })],
    ['LS2S-ELEM-025', volcano(true)],
    ['LS2S-ELEM-027', figure(151, 'A solar system model with the Sun at the center. Planets travel on paths around it, and a small moon travels around one planet.', ({label,path})=>{
      [39,79,120].forEach(r=>ellipse(path,155,73,r,r*0.39,{stroke:'#9bb5c6',weight:1}));
      disk(path,155,73,17,gold);
      disk(path,120,80,5,amber);
      disk(path,209,95,8,blue);
      ellipse(path,209,95,17,10,{stroke:blue,weight:1});
      disk(path,225,98,3,ink);
      disk(path,264,55,11,green);
      label('Sun',142,33,13,true);
      label('Selected paths and objects. Diagram not to scale.',17,142,11);
    })],
    ['LS2S-ELEM-028', figure(149,'A fixed flashlight shines on one side of a globe. An arrow shows the globe spinning once about its axis.',({box,label,path})=>{
      lamp({box,label,path},32,81,156);
      globe(path,211,81,39);
      path([[211,29],[211,43]],{stroke:ink,weight:1.5});
      path([[211,120],[211,130]],{stroke:ink,weight:1.5});
      arrow(path,[[187,41],[196,34],[220,34],[234,42]]);
      label('Fixed flashlight',24,129,12);
      label('One full spin',178,144,12);
    })],
    ['LS2S-ELEM-029', starField('Orion sky pattern. Three highlighted stars form a nearly straight line across the middle.',
      [[0,1,5,4,6,0],[3,4,5],[5,7],[3,6]],[[112,28],[210,39],[86,35],[136,77],[157,82],[178,87],[118,122],[206,129]],[3,4,5],'Orion. Look at the three highlighted stars.')],
    ['LS2S-ELEM-030', table('Toy Car Friction Test','Three cars of the same type. Three trials.',[22,151],
      ['Part of the test','Setup or record'],[['Ramps','Identical'],['Landing surfaces','Wood and rough cloth'],['Measurement','Distance each car travels']])],
    ['LS2S-ELEM-034', table('Monggo Plant Growth Test','Question: How does fertilizer affect plant height?',[22,172],
      ['Factor','Across the two groups'],[['Sunlight','Equal'],['Water amount','Different'],['Fertilizer amount','Different']])],
    ['LS2S-ELEM-041', timeline('Monggo Plant Development', [
      ['Germination',(p,x,y)=>{ellipse(p,x,y,9,6,{fill:brown});p([[x,y+4],[x+5,y+10],[x+2,y+15]],{stroke:green,weight:2});}],
      ['Leaves',(p,x,y)=>sprout(p,x,y)],
      ['Flowers',(p,x,y)=>{sprout(p,x,y);[-5,0,5].forEach(dx=>disk(p,x+dx,y-16,3.7,gold));}],
      ['Pods',(p,x,y)=>{sprout(p,x,y);ellipse(p,x+9,y-9,4,10,{fill:green});}],
    ])],
    ['LS2S-ELEM-051', figure(152,'A flag is attached to one end of a rope. The rope passes over a wheel fixed to the top of a pole. The free end is pulled down.',({box,label,path})=>{
      box(156,32,8,96,brown);
      disk(path,160,30,16,blue);
      disk(path,160,30,4,white);
      path([[144,94],[144,30],[147,21],[154,15],[165,15],[173,21],[176,30],[176,113]],{stroke:ink,weight:2});
      path([[144,54],[98,54],[98,79],[144,79]],{fill:gold,closed:true});
      arrow(path,[[193,57],[193,111]]);
      label('Pull down',205,87,12);
      label('Flag and rope',85,140,12);
    })],
    ['LS2S-ELEM-057', figure(111,'The four objects selected for a solar system chart are the Sun, Earth, the Moon and Jupiter.',({box,label,path})=>{
      box(12,10,296,90,pale);
      [[52,18,gold,'Sun'],[126,12,blue,'Earth'],[197,7,'#8596a6','Moon'],[268,16,brown,'Jupiter']].forEach(([x,r,color,name])=>{
        disk(path,x,48,r,color);
        label(name,x-name.length*3,83,12,true);
      });
    })],
    ['LS2S-ELEM-058', figure(154,'Two views of a rotating globe with the flashlight fixed to its left. First, a sticker is on the illuminated half. Later, the same sticker has moved to the dark half.',({box,label,path})=>{
      label('First',33,24,13,true);
      label('Later',183,24,13,true);
      [[16,111,99],[167,262,275]].forEach(([lampX,globeX,dotX])=>{
        lamp({box,label,path},lampX,77,globeX-32);
        globe(path,globeX,77,30);
        disk(path,dotX,77,5,'#ffe8a5');
      });
      arrow(path,[[119,123],[199,123]]);
      label('Same sticker and fixed flashlight in both views',19,146,11);
    })],
    ['LS2S-ELEM-059', starField('Sky guide showing the Southern Cross. Four highlighted stars form a cross, with a fifth nearby star off to the side.',
      [[0,1],[2,3]],[[162,36],[162,121],[127,68],[196,68],[140,90]],[0,1,2,3],'Sky guide: Southern Cross')],
    ['LS2S-ELEM-060', table('Ball Drop Observation','Same drop height and similar ball size.',[22,145],
      ['Record','What the learner noted'],[['Compared','Balls of different masses'],['Repeats','Three drops'],['Result','The balls land almost together']])],
    ['LS2S-ELEM-064', table('Sugar Dissolving Test','Does temperature affect how fast sugar dissolves?',[22,170],
      ['Factor','Across four cups'],[['Water amount','Equal'],['Water temperature','Different'],['Sugar amount','Different']])],
    ['LS2S-ELEM-071', timeline('Frog Life Cycle', [
      ['Eggs in water',(p,x,y)=>[[-9,2],[0,-6],[9,2],[1,8]].forEach(([dx,dy])=>{disk(p,x+dx,y+dy,5,'#83b8d8');disk(p,x+dx,y+dy,2,ink);})],
      ['Tadpole',(p,x,y)=>{ellipse(p,x-4,y,9,6,{fill:green});p([[x+2,y],[x+10,y-5],[x+17,y+5]],{stroke:green,weight:3});}],
      ['Adult frog',(p,x,y)=>{ellipse(p,x,y,13,8,{fill:green});[-1,1].forEach(side=>{disk(p,x+side*7,y-7,4,lightGreen);p([[x+side*7,y+3],[x+side*15,y+9],[x+side*19,y+4]],{stroke:green,weight:3});});}],
    ])],
    ['LS2S-ELEM-081', figure(145,'A carpenter uses an axe. The sharpened axe head enters a piece of wood and spreads the two sides of the split.',({box,label,path})=>{
      path([[140,59],[257,23]],{stroke:brown,weight:10});
      path([[107,45],[158,45],[133,103]],{fill:'#829aa9',closed:true});
      path([[52,92],[112,92],[125,114],[102,124],[52,124]],{fill:brown,closed:true});
      path([[150,92],[233,92],[233,124],[151,124],[139,113]],{fill:brown,closed:true});
      arrow(path,[[112,113],[78,113]],white);
      arrow(path,[[154,113],[190,113]],white);
      label('Axe head splitting wood',70,139,12);
    })],
    ['LS2S-ELEM-082', table('Weather Observation Log','One day of observation.',[23,165],
      ['Instrument','Reading'],[['Rain gauge','18 mm']])],
    ['LS2S-ELEM-085', volcano(false)],
    ['LS2S-ELEM-088', figure(158,'Two models. Arrow A wraps around a globe on its axis. Arrow B follows the path of Earth around the Sun.',({box,label,path})=>{
      box(12,11,140,133,pale);
      box(158,11,150,133,pale);
      label('A',22,32,15,true);
      label('B',168,32,15,true);
      globe(path,82,79,28,false);
      path([[70,117],[93,39]],{stroke:ink,weight:2});
      arrow(path,[[52,72],[45,81],[54,89],[84,96],[119,85]]);
      ellipse(path,231,81,58,35,{stroke:'#88aabe',weight:1.5});
      disk(path,231,81,16,gold);
      disk(path,285,94,8,blue);
      arrow(path,[[177,75],[185,60],[208,49],[232,46]]);
      label('Axis',66,137,12);
      label('Sun',221,123,12);
      label('Earth',268,120,12);
    })],
  ]);
})();

// Retain the illustration (or text-only stimulus) used by pre-update snapshots.
((figures)=>{
  function register(id,height,stimulus,description,draw){
    const old=figures.get(id);
    figures.set(id,{width:320,height,description,previous:{stimulus,figure:old},draw:g=>draw(g,old)});
  }
  register('LS2S-ELEM-078',221,"A learner rubs both hands quickly and feels them becoming warm.","The same block slides down a ramp onto either smooth plastic or rough cloth. Release it without pushing. Measure how far it travels on the flat surface.",(g)=>{
    g.box(0,0,320,221,"#eff6fa");
    g.box(0,0,320,32,"#153456");
    g.label("Same block • Same release point",10,22,15,true,"#ffffff");
    g.path([[18,59],[18,101],[117,101]],{fill:"#90acc4",closed:true});
    g.path([[36,67],[42.64,51.35],[67.49,61.9],[60.85,77.55]],{fill:"#af4420",closed:true});
    g.box(116,101,191,8,"#407995");
    g.label("Smooth plastic",138,92,14,true,"#153456");
    g.path([[18,142],[18,184],[117,184]],{fill:"#90acc4",closed:true});
    g.path([[36,150],[42.64,134.35],[67.49,144.9],[60.85,160.55]],{fill:"#af4420",closed:true});
    g.box(116,184,191,8,"#8d5533");
    g.label("Rough cloth",138,175,14,true,"#153456");
    for(let x=118;x<305;x+=7)g.path([[x,184],[x+4,181]],{stroke:"#8d5533",weight:2});
    g.label("Release without pushing. Measure on the flat.",9,212,13,false,"#153456");
  });
})(globalThis.ls2ScienceFigures);
