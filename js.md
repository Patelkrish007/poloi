| Prefix        | Description                                  | Example Output/Usage                                   |
|---------------|----------------------------------------------|--------------------------------------------------------|
| logv          | Console log variable                         | console.log(variable);                                 |
| logs          | Console log string                           | console.log('message');                                |
| logt          | Console log template                         | console.log(`label:`, value);                          |
| warn          | Console warn                                 | console.warn('warning');                               |
| err           | Console error                                | console.error('error');                                |
| ctab          | Console table                                | console.table(objectOrArray);                          |
| ctime         | Console.time/Console.timeEnd                 | console.time('label'); ... console.timeEnd('label');   |
| cdir          | Console.dir for objects                      | console.dir(object, {depth: null});                    |

| logtype        | Log typeof a variable                        |
| logvt          | Log variable value and its type              |
| loglen         | Log array/object length                      |
| logkeys        | Log object keys                              |
| logvals        | Log object values                            |
| logentries     | Log object entries                           |
| logjoin        | Log array join                               |
| logisarr       | Log Array.isArray check                      |
| logisnull      | Log null check                               |
| logisundef     | Log undefined check                          |
| loglab         | Log with label                               |
| logemoji       | Log with emoji label                         |
| logjson        | Log object as pretty JSON                    |
| logerr         | Log error object                             |
| logwarn        | Log warning                                  |
| logtabarr      | Log array as table                           |
| logtabobj      | Log object as table                          |
| loggroup       | Console group                                |
| loggroupc      | Collapsed console group                      |
| logassert      | Console.assert                               |
| logclear       | Console.clear                                |
| logcount       | Console.count                                |
| logcountreset  | Console.countReset                           |
| logdirxml      | Console.dirxml                               |
| logtrace       | Console.trace                                |
| logprofile     | Console.profile                              |
| logtimelog     | Console.timeLog                              |
| logdir         | Console.dir with depth                       |
| logmulti       | Log multiple variables/labels                |
| logcall        | Log function call result                     |
| logperf        | Log performance.now                          |
| logmem         | Log window.performance.memory                |
| logenv         | Log environment variable                     |
| logdoc         | Log document object                          |
| logwin         | Log window object                            |
| logloc         | Log window.location                          |
| lognav         | Log navigator object                         |
| logstyle       | Styled console log                           |
| logwarnstyle   | Warning styled log                           |
| logerrstyle    | Error styled log                             |
| loggrad        | Gradient styled log                          |
| logarrsp       | Log array spread                             |
| logobjsp       | Log object spread                            |
| logkeystr      | Log joined object keys                       |
| logvalstr      | Log joined object values                     |





| const         | Const declaration                            | const name = value;                                    |
| let           | Let declaration                              | let name = value;                                      |
| var           | Var declaration                              | var name = value;                                      |
| carr          | Const array                                  | const arr = [elements];                                |
| cobj          | Const object                                 | const obj = { key1: value1, key2: value2 };            |
| desobj        | Destructure object properties                | const { prop1, prop2 } = object;                       |
| desarr        | Destructure array elements                   | const [first, second] = array;                         |





| cov            | Conditional (ternary) const value            |
| lev            | Conditional (ternary) let value              |
| cdesarr        | Array destructuring (const)                  |
| ldesarr        | Array destructuring (let)                    |
| cdesobj        | Object destructuring (const)                 |
| ldesobj        | Object destructuring (let)                   |
| cdesdef        | Object destructure with default value        |
| crestarr       | Destructure array with rest                  |
| crestobj       | Destructure object with rest                 |
| cdateiso       | Current date ISO string (const)              |
| crandint       | Random integer in range (const)              |
| crandf         | Random float in range (const)                |
| cuniqarr       | Unique array using Set (const)               |
| cclonearr      | Clone array (shallow, const)                 |
| ccloneobj      | Clone object (shallow, const)                |
| cdeepobj       | Deep clone object (const)                    |
| carrfind       | Array find (const)                           |
| carrfilter     | Array filter (const)                         |
| carrmap        | Array map (const)                            |
| carreduce      | Array reduce (const)                         |
| carrsome       | Array some (const)                           |
| carrevery      | Array every (const)                          |
| carrinc        | Array includes (const)                       |
| cobjkeys       | Object.keys (const)                          |
| cobjvals       | Object.values (const)                        |
| cobjentries    | Object.entries (const)                       |
| cobjfroment    | Object.fromEntries (const)                   |
| carrflat       | Array.flat (const)                           |
| carrfmap       | Array.flatMap (const)                        |
| carrrev        | Reversed copy of array (const)               |
| carrsort       | Sorted copy of array (const)                 |
| csetarr        | Set from array (const)                       |
| cmaparr        | Map from array of pairs (const)              |




| carrbuf       | ArrayBuffer declaration                      |
| ctarr         | TypedArray declaration                       |
| cpromres      | Resolved promise                             |
| cpromrej      | Rejected promise                             |
| cagen         | Async generator function                     |
| cfnbind       | Bind function to context                     |
| cobjmeth      | Function as object method (shorthand)        |
| lobjmeths     | Object with multiple methods                 |
| cfreeze       | Frozen (immutable) object                    |
| cseal         | Sealed object                                |
| cobjnullp     | Object with null prototype                   |
| csparse       | Sparse array                                 |
| carrtuples    | Array of tuples                              |
| cobjfromarr   | Object from array of key-value pairs         |
| cqueue        | Array as a queue                             |
| cstack        | Array as a stack                             |
| cobjsym       | Object with symbol key                       |
| cobjtostr     | Object with custom toString                  |
| cobjvalof     | Object with custom valueOf                   |
| cobjiter      | Object with custom iterator                  |
| cobjaiter     | Object with async iterator                   |
| cobjproto     | Object with custom prototype                 |
| dummy         | Dummy placeholder                            |







| carrobj       | Array of objects                             |
| carrsp        | Array using spread operator                  |
| carrset       | Array from a Set                             |
| cset          | Set declaration                              |
| cmap          | Map declaration                              |
| cweakset      | WeakSet declaration                          |
| cweakmap      | WeakMap declaration                          |
| csym          | Symbol declaration                           |
| cbig          | BigInt declaration                           |
| cdate         | Date declaration                             |
| creg          | RegExp declaration                           |
| cobjfn        | Object with function property                |
| cobjgs        | Object with getter/setter                    |
| larrempty     | Array with empty slots                       |
| larrmulti     | Multidimensional array                       |
| lobjdyn       | Object with dynamic keys                     |
| lobjclone     | Clone object using Object.assign             |
| lobjdeep      | Deep clone object                            |
| tuple         | Tuple (array with two elements)              |






| fn            | Function declaration                         | function name(params) { ... }                          |
| fne           | Function expression                          | const name = function(params) { ... };                 |
| afn           | Arrow function                               | const name = (params) => { ... };                      |
| iife          | IIFE                                         | (function() { ... })();                                |
| niife         | Named IIFE                                   | (function name() { ... })();                           |
| afunc         | Async function                               | async function name(params) { ... }                    |
| aafn          | Async arrow function                         | const name = async (params) => { ... };                |
| cbf           | Callback function                            | function callback(params) { ... }                      |
| genfn         | Generator function                           | function* generator(params) { ... }   







| for           | For loop                                     | for (let i = 0; i < array.length; i++) { ... }         |
| forof         | For...of loop                                | for (const item of array) { ... }                      |
| forin         | For...in loop                                | for (const key in object) { ... }                      |
| map           | Array map                                    | array.map((item, index) => { ... });                   |
| filter        | Array filter                                 | array.filter(item => condition);                       |
| reduce        | Array reduce                                 | array.reduce((acc, item) => { ... }, initialValue);    |
| feach         | Array forEach                                | array.forEach((item, index) => { ... });               |
| find          | Array find                                   | array.find(item => condition);                         |
| some          | Array some                                   | array.some(item => condition);                         |
| every         | Array every                                  | array.every(item => condition);                        |
| includes      | Array includes                               | array.includes(element);                               |
| slice         | Array slice                                  | array.slice(start, end);                               |
| splice        | Array splice                                 | array.splice(start, deleteCount, item);                |
| flat          | Array flat                                   | array.flat(depth)                                      |
| concat        | Array concat                                 | array1.concat(array2)                                  |
| sort          | Array sort                                   | array.sort((a, b) => a - b);                           |
| reverse       | Array reverse                                | array.reverse();                                       |
| okeys         | Object.keys                                  | Object.keys(object)                                    |
| ovals         | Object.values                                | Object.values(object)                                  |
| oentries      | Object.entries                               | Object.entries(object)                                 |
| oassign       | Object.assign                                | Object.assign(target, source)                          |
| ospread       | Object spread                                | const newObj = { ...obj1, ...obj2 };                   |
| jdcopy        | Deep copy object (JSON)                      | const copy = JSON.parse(JSON.stringify(object));        |
| freeze        | Freeze object                                | Object.freeze(object);                                 |
| seal          | Seal object                                  | Object.seal(object);                                   |
| stemp         | String template                              | `Hello, name!`                                        |
| stonum        | String to number                             | Number(string)                                         |
| ntostr        | Number to string                             | number.toString()                                      |
| split         | String split                                 | string.split(',')                                      |
| replace       | String replace                               | string.replace(search, replacement)                    |
| sincl         | String includes                              | string.includes(substring)                             |
| sstart        | String startsWith                            | string.startsWith(substring)                           |
| send          | String endsWith                              | string.endsWith(substring)                             |
| strim         | String trim                                  | string.trim()                                          |
| srepeat       | String repeat                                | string.repeat(count)                                   |
| spadstart     | String padStart                              | string.padStart(length, 'char')                        |
| spadend       | String padEnd                                | string.padEnd(length, 'char')                          |
| randint       | Random int between min/max                   | Math.floor(Math.random() * (max - min + 1)) + min      |
| mround        | Math round                                   | Math.round(number)                                     |
| mfloor        | Math floor                                   | Math.floor(number)                                     |
| mceil         | Math ceil                                    | Math.ceil(number)                                      |
| mabs          | Math absolute value                          | Math.abs(number)                                       |
| mmax          | Math max                                     | Math.max(...numbers)                                   |
| mmin          | Math min                                     | Math.min(...numbers)                                   |
| mpow          | Math power                                   | Math.pow(base, exp)                                    |
| msqrt         | Math square root                             | Math.sqrt(number)                                      |
| date          | Current date                                 | const now = new Date();                                |
| fdate         | Format date                                  | date.toLocaleDateString('en-US', { ... })              |
| gettime       | Get time in ms                               | date.getTime()                                         |
| datenow       | Current timestamp in ms                      | Date.now()                                             |
| dparse        | Parse date from string                       | Date.parse(string)                                     |
| d2iso         | Date to ISO string                           | date.toISOString()                                     |




| nfne          | Named function expression                    |
| fnretfn       | Function returning a function (closure)      |
| fncurry       | Curried function                             |
| fncompose     | Compose multiple functions                   |
| fnpipe        | Pipe multiple functions                      |
| fnmemo        | Memoization utility                          |
| fnonce        | Function that runs only once                 |
| fndebounce    | Debounce utility                             |
| fnthrottle    | Throttle utility                             |
| fndestruct    | Function with destructured object params     |
| fnrec         | Recursive function template                  |
| fntailrec     | Tail recursive function                      |
| fncbdef       | Function with default callback               |
| fntry         | Function with try/catch                      |
| fnpromise     | Function returning a Promise                 |
| fncbpromise   | Function supporting callback and promise     |
| fnvarargs     | Function with variable arguments (ES5)       |
| fnfactory     | Factory function pattern                     |
| fnselfinv     | Self-invoking named function                 |
| aifn          | Async immediately-invoked function           |
| fntimeout     | Function using setTimeout                    |
| fninterval    | Function using setInterval                   |
| fnswitch      | Function with switch statement               |
| fnmaplookup   | Function with map/object lookup              |
| fnretarrow    | Function returning arrow function            |








dom.json
| Prefix        | Description                                  | Example Output/Usage                                   |
|---------------|----------------------------------------------|--------------------------------------------------------|
| gebi          | Get element by ID                            | document.getElementById('id')                          |
| qs            | Query selector                               | document.querySelector('selector')                     |
| qsa           | Query selector all                           | document.querySelectorAll('selector')                  |
| sethtml       | Set innerHTML                                | element.innerHTML = 'content';                         |
| settext       | Set textContent                              | element.textContent = 'text';                          |
| addevent      | Add event listener                           | element.addEventListener('event', (e) => { ... });     |
| remevent      | Remove event listener                        | element.removeEventListener('event', handler);         |
| prevent       | Prevent default                              | event.preventDefault();                                |
| stopprop      | Stop event propagation                       | event.stopPropagation();                               |
| celem         | Create DOM element                           | document.createElement('tag')                          |
| append        | Append child to parent                       | parent.appendChild(child);                             |
| removechild   | Remove child from parent                     | parent.removeChild(child);                             |
| setattr       | Set element attribute                        | element.setAttribute('attr', 'value');                 |
| getattr       | Get element attribute                        | element.getAttribute('attr');                          |
| cladd         | Add class to element                         | element.classList.add('className');                    |
| clremove      | Remove class from element                    | element.classList.remove('className');                 |
| cltoggle      | Toggle class on element                      | element.classList.toggle('className');                 |
| promise       | New Promise                                  | new Promise((resolve, reject) => { ... });             |
| thencatch     | Then/catch chain                             | promise.then(...).catch(...);                          |
| trycatch      | Async/await try/catch                        | try { ... } catch (error) { ... }                      |
| fetch         | Fetch API                                    | fetch('url').then(...).catch(...);                     |
| afetch        | Async/await fetch                            | try { ... await fetch('url') ... } catch (error) { ... }|
| lset          | Local storage set                            | localStorage.setItem('key', JSON.stringify(value));     |
| lget          | Local storage get                            | JSON.parse(localStorage.getItem('key'))                |
| sset          | Session storage set                          | sessionStorage.setItem('key', JSON.stringify(value));   |
| sget          | Session storage get                          | JSON.parse(sessionStorage.getItem('key'))              |
| cookieSet     | Set a cookie                                 | document.cookie = 'name=value; path=/; expires=expires';|
| cookieGet     | Get a cookie value                           | document.cookie.split('; ').find(...).split('=')[1]    |
| typeof        | Typeof operator                              | typeof variable                                        |
| instanceof    | Instanceof operator                          | object instanceof Class                                |
| isarr         | Is Array                                     | Array.isArray(array)                                   |
| isnan         | Check if value is NaN                        | isNaN(value)                                           |
| isfinite      | Check if value is finite                     | isFinite(value)                                        |
| isnull        | Check if value is null                       | value === null                                         |
| isundef       | Check if value is undefined                  | typeof value === 'undefined'                           |
| debounce      | Debounce function                            | function debounce(fn, delay) { ... }                   |
| throttle      | Throttle function                            | function throttle(fn, limit) { ... }                   |
| deepclone     | Deep clone object                            | function deepClone(obj) { ... }                        |
| noop          | No operation function                        | const noop = () => {};                                 |
| once          | Function that can only be called once        | function once(fn) { ... }                              |
| imp           | ESM import                                   | import module from 'module-name';                      |
| exp           | ESM export                                   | export obj;                                            |
| req           | CommonJS require                             | const module = require('module-name');                 |
| modexp        | CommonJS export                              | module.exports = obj;                                  |
