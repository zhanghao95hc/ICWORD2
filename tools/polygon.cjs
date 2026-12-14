module.exports=function inside(a,x,y){
  let on=false;
  for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
    if((a[i+1]>y)!==(a[j+1]>y)&&x<(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1])+a[i])on=!on
  }
  return on;
};
