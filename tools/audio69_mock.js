'use strict';
// Deterministic Web Audio/media doubles: graph, clocks, lifecycle and promise ownership.
// No hardware audio output. Used for both isolated and assembled integration tests.
class Param{
 constructor(v=0){this.value=v;this.calls=0}
 update(v,t){if(!Number.isFinite(v)||!Number.isFinite(t))throw Error('non-finite AudioParam');this.value=v;this.calls++}
 setValueAtTime(v,t){this.update(v,t)} setTargetAtTime(v,t,tau){if(!(tau>0))throw Error('invalid tau');this.update(v,t)}
 cancelScheduledValues(t){if(!Number.isFinite(t))throw Error('non-finite time')}
 linearRampToValueAtTime(v,t){this.update(v,t)} exponentialRampToValueAtTime(v,t){if(!(v>0))throw Error('invalid exponential');this.update(v,t)}
}
class Node{
 constructor(ctx,kind){this.ctx=ctx;this.kind=kind;this.connections=[];this.disconnected=false;for(const k of ['gain','frequency','Q','pan','threshold','ratio','attack','release','knee','delayTime'])this[k]=new Param();ctx.nodes.push(this)}
 connect(n){this.connections.push(n);return n}disconnect(){this.disconnected=true;this.connections=[]}
 start(t=0){this.startAt=t;this.started=true;this.ctx.sources.add(this);if(this.kind==='buffer'&&!this.loop&&this.buffer)this.endAt=t+this.buffer.length/this.buffer.sampleRate}
 stop(t){if(t===undefined||t<=this.ctx.currentTime){this.finish()}else this.endAt=t}
 finish(){if(this.ended)return;this.ended=true;this.ctx.sources.delete(this);this.onended?.()}
}
class AudioContextMock{
 constructor(){this.currentTime=0;this.sampleRate=8000;this.state='running';this.nodes=[];this.sources=new Set();this.destination=new Node(this,'destination')}
 createGain(){return new Node(this,'gain')}createDynamicsCompressor(){return new Node(this,'compressor')}createDelay(){return new Node(this,'delay')}
 createBiquadFilter(){return new Node(this,'filter')}createStereoPanner(){return new Node(this,'panner')}createOscillator(){return new Node(this,'osc')}createBufferSource(){return new Node(this,'buffer')}createMediaElementSource(el){const n=new Node(this,'media');n.el=el;return n}
 createBuffer(ch,n,sampleRate){const d=Array.from({length:ch},()=>new Float32Array(n));return{length:n,sampleRate,getChannelData:i=>d[i]}}
 advance(t){if(this.state!=='running')return;this.currentTime+=t;for(const n of [...this.sources])if(Number.isFinite(n.endAt)&&n.endAt<=this.currentTime)n.finish()}
 suspend(){this.state='suspended';return Promise.resolve()}resume(){this.state='running';return Promise.resolve()}close(){this.state='closed';return Promise.resolve()}
}
class AudioMock{
 constructor(){this.paused=true;this.readyState=4;this.events={};this.playCount=0;this.pauseCount=0;this.mode='ready'}
 canPlayType(){return ''}addEventListener(k,f){this.events[k]=f}
 play(){this.playCount++;if(this.mode==='reject')return Promise.reject(Object.assign(new Error('autoplay'),{name:'NotAllowedError'}));
  this.paused=false;if(this.mode==='defer')return new Promise(resolve=>{this.resolvePlay=()=>{this.paused=false;resolve()}});return Promise.resolve()}
 pause(){this.paused=true;this.pauseCount++}load(){}
}
module.exports={AudioContextMock,AudioMock,Param};
