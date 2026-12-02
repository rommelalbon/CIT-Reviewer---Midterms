/* Shared by the app and the build tools: a stable id for each spoken clip. */
(function(root){
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h>>>0}
function djb(s){let h=5381;for(let i=0;i<s.length;i++){h=(Math.imul(h,33)+s.charCodeAt(i))>>>0}return h>>>0}
function clipId(t){t=String(t);return fnv(t).toString(16).padStart(8,'0')+djb(t).toString(16).padStart(8,'0')}
function explText(q){return 'The answer is: '+q[1][q[2]]+'. '+q[3]}
const api={clipId,explText};
if(typeof module!=='undefined')module.exports=api;else root.CLIP=api;
})(this);
