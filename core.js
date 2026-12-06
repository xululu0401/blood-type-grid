const ABO={A:['AA','AO'],B:['BB','BO'],AB:['AB'],O:['OO']};
const RH={positive:['++','+-'],negative:['--']};
function cross(a,b){const out={}; for(const x of a) for(const y of b) for(const ax of x) for(const by of y){const alleles=[ax,by]; const key=alleles.sort().join(''); out[key]=(out[key]||0)+1;} return out;}
function aboPhen(g){return g==='OO'?'O':g==='AB'?'AB':g.includes('A')?'A':'B';}
function rhPhen(g){return g==='--'?'negative':'positive';}
function probabilities(parentA,parentB,parentRhA,parentRhB){
 if(!ABO[parentA]||!ABO[parentB]||!RH[parentRhA]||!RH[parentRhB]) throw Error('请选择完整的父母血型');
 const a=cross(ABO[parentA],ABO[parentB]), r=cross(RH[parentRhA],RH[parentRhB]);
 const totalA=Object.values(a).reduce((s,v)=>s+v,0), totalR=Object.values(r).reduce((s,v)=>s+v,0);
 const abo={A:0,B:0,AB:0,O:0}; Object.entries(a).forEach(([g,n])=>abo[aboPhen(g)]+=n/totalA);
 const rh={positive:0,negative:0}; Object.entries(r).forEach(([g,n])=>rh[rhPhen(g)]+=n/totalR);
 const joint=[]; for(const [x,p] of Object.entries(abo)) for(const [y,q] of Object.entries(rh)) joint.push({type:x+(y==='positive'?'+':'−'),p:p*q});
 return {abo,rh,joint,genotypes:{abo:a,rh:r}};
}
if(typeof module!=='undefined') module.exports={probabilities,aboPhen,rhPhen};
