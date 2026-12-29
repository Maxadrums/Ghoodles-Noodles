// Puts the whole house together.
import {part,steps} from './lib.mjs';import {N0} from './plan.mjs';import {shell} from './shell.mjs';
const opt=async f=>{try{return await import(f)}catch(e){if(e.code!='ERR_MODULE_NOT_FOUND')throw e;console.log('no '+f);return{}}};
const R=await opt('./rooms.mjs'),S=await opt('./street.mjs');
export const make=()=>{R.rooms?.();shell();S.street?.();part(N0)};
