# CSS Snippets Documentation

## Core Snippets

| Prefix      | Description                          | Example Output/Usage                                    |
|-------------|--------------------------------------|---------------------------------------------------------|
| ztcss2      | Complete CSS reset with variables    | `:root {...} * {...} html { font-size: 62.5%; }`        |
| ztcss2e     | Customizable CSS reset template      | `:root {...} * {...}`                                   |
| ztcss1      | Minimal CSS reset without variables  | `* { margin:0; padding:0; box-sizing:border-box; }`     |
| rooc        | Set CSS variable in :root            | `--main-color: #fff;`                                   |
| ccdfja      | Center flexbox class                 | `.foo { display:flex; justify-content:center; ...}`      |
| ccdfa       | Align items center (flex class)      | `.foo { display:flex; align-items:center; ...}`          |
| ccdfj       | Justify content center (flex class)  | `.foo { display:flex; justify-content:center; ...}`      |
| cidfja      | Center flexbox id                    | `#bar { display:flex; justify-content:center; ...}`      |
| cidfa       | Align items center (flex id)         | `#bar { display:flex; align-items:center; ...}`          |
| cidfj       | Justify content center (flex id)     | `#bar { display:flex; justify-content:center; ...}`      |
| bsb         | 2px solid black border               | `border: 2px solid black;`                              |
| bsbc        | 2px solid custom color border        | `border: 2px solid blue;`                               |
| bsbl        | 2px solid blue border                | `border: 2px solid blue;`                               |
| bsr         | 2px solid red border                 | `border: 2px solid red;`                                |
| bsw         | 2px solid white border               | `border: 2px solid white;`                              |
| br50        | Border radius 50%                    | `border-radius: 50%;`                                   |
| brc         | Custom border radius                 | `border-radius: 8px;`                                   |
| br2         | Border radius 2px                    | `border-radius: 2px;`                                   |
| br5         | Border radius 5px                    | `border-radius: 5px;`                                   |
| br10        | Border radius 10px                   | `border-radius: 10px;`                                  |
| br20        | Border radius 20px                   | `border-radius: 20px;`                                  |
| c           | Class snippet                        | `.foo { ... }`                                          |
| i           | Id snippet                           | `#bar { ... }`                                          |
| p           | Padding                              | `padding: 10px;`                                        |
| m           | Margin                               | `margin: 10px;`                                         |
| px          | Padding left/right                   | `padding-left: 10px; padding-right: 20px;`              |
| py          | Padding top/bottom                   | `padding-top: 10px; padding-bottom: 20px;`              |
| mx          | Margin left/right                    | `margin-left: 10px; margin-right: 20px;`                |
| my          | Margin top/bottom                    | `margin-top: 10px; margin-bottom: 20px;`                |
| fr          | Flex row                             | `display: flex; flex-direction: row;`                   |
| fc          | Flex column                          | `display: flex; flex-direction: column;`                |
| fw          | Flex wrap                            | `flex-wrap: wrap;`                                      |
| ac          | Align items center                   | `align-items: center;`                                  |
| jc          | Justify content center               | `justify-content: center;`                              |
| jb          | Justify content between              | `justify-content: space-between;`                       |
| ja          | Justify content around               | `justify-content: space-around;`                        |
| jev         | Justify content evenly               | `justify-content: space-evenly;`                        |
| gap         | Flex/grid gap                        | `gap: 10px;`                                            |
| g           | CSS grid basic                       | `display: grid; grid-template-columns: repeat(3, 1fr);` |
| ga          | Grid area                            | `grid-area: header;`                                    |
| gc          | Grid column span                     | `grid-column: 1 / 3;`                                   |
| gr          | Grid row span                        | `grid-row: 1 / 3;`                                      |
| w           | Width                                | `width: 100px;`                                         |
| h           | Height                               | `height: 100px;`                                        |
| minw        | Min width                            | `min-width: 100px;`                                     |
| maxw        | Max width                            | `max-width: 100px;`                                     |
| minh        | Min height                           | `min-height: 100px;`                                    |
| maxh        | Max height                           | `max-height: 100px;`                                    |
| bg          | Background color                     | `background-color: #fff;`                               |
| bgi         | Background image                     | `background-image: url('...');`                         |
| bgsz        | Background size                      | `background-size: cover;`                               |
| bgp         | Background position                  | `background-position: center;`                          |
| bgr         | Background repeat                    | `background-repeat: no-repeat;`                         |
| bxsh        | Box shadow                           | `box-shadow: 0 2px 8px rgba(0,0,0,0.2);`                |
| txsh        | Text shadow                          | `text-shadow: 1px 1px 2px #000;`                        |
| fs          | Font size                            | `font-size: 1rem;`                                      |
| fwg         | Font weight                          | `font-weight: 700;`                                     |
| ff          | Font family                          | `font-family: 'Arial, sans-serif';`                     |
| clr         | Font color                           | `color: #333;`                                          |
| ta          | Text align                           | `text-align: center;`                                   |
| lh          | Line height                          | `line-height: 1.5;`                                     |
| ls          | Letter spacing                       | `letter-spacing: 0.05em;`                               |
| of          | Overflow                             | `overflow: auto;`                                       |
| ofx         | Overflow X                           | `overflow-x: auto;`                                     |
| ofy         | Overflow Y                           | `overflow-y: auto;`                                     |
| zi          | Z-index                              | `z-index: 10;`                                          |
| pabs        | Position absolute                    | `position: absolute;`                                   |
| prel        | Position relative                    | `position: relative;`                                   |
| pfix        | Position fixed                       | `position: fixed;`                                      |
| pst         | Position sticky                      | `position: sticky;`                                     |
| top         | Top position                         | `top: 0;`                                               |
| right       | Right position                       | `right: 0;`                                             |
| bottom      | Bottom position                      | `bottom: 0;`                                            |
| left        | Left position                        | `left: 0;`                                              |
| cp          | Cursor pointer                       | `cursor: pointer;`                                      |
| pen         | Pointer events none                  | `pointer-events: none;`                                 |
| trn         | Transition                           | `transition: all 0.3s ease;`                            |
| trr         | Transform rotate                     | `transform: rotate(45deg);`                             |
| trs         | Transform scale                      | `transform: scale(1.1);`                                |
| trt         | Transform translate                  | `transform: translate(10px, 10px);`                     |
| usn         | User select none                     | `user-select: none;`                                    |
| opc         | Opacity                              | `opacity: 0.5;`                                         |
| ofc         | Object-fit cover                     | `object-fit: cover;`                                    |
| ofct        | Object-fit contain                   | `object-fit: contain;`                                  |
| bn          | Border none                          | `border: none;`                                         |
| on          | Outline none                         | `outline: none;`                                        |
| apn         | Appearance none                      | `appearance: none;`                                     |
| lsn         | List style none                      | `list-style: none;`                                     |
| tdn         | Text decoration none                 | `text-decoration: none;`                                |
| tu          | Uppercase                            | `text-transform: uppercase;`                            |
| tl          | Lowercase                            | `text-transform: lowercase;`                            |
| tc          | Capitalize                           | `text-transform: capitalize;`                           |
| ell         | Ellipsis single line                 | `white-space:nowrap; overflow:hidden; text-overflow:ellipsis;` |
| seln        | User cannot select text              | `user-select: none;`                                    |
| selt        | User can select text                 | `user-select: text;`                                    |
| dsb         | Disabled style                       | `opacity:0.5; pointer-events:none;`                     |
| rb          | Button reset                         | `button { background:none; border:none; ... }`           |
| hv          | Hover state                          | `&:hover { ... }`                                       |
| fcus        | Focus state                          | `&:focus { ... }`                                       |
| actv        | Active state                         | `&:active { ... }`                                      |
| mqm         | Mobile media query                   | `@media (max-width: 600px) { ... }`                     |
| mqt         | Tablet media query                   | `@media (max-width: 900px) { ... }`                     |
| mqd         | Desktop media query                  | `@media (min-width: 1200px) { ... }`                    |
| svgf        | SVG fill color                       | `fill: #000;`                                           |
| svgs        | SVG stroke color                     | `stroke: #000;`                                         |
| fbl         | Blur filter                          | `filter: blur(4px);`                                    |
| fgr         | Grayscale filter                     | `filter: grayscale(100%);`                              |
| fbr         | Brightness filter                    | `filter: brightness(1.2);`                              |
| ar          | Aspect ratio                         | `aspect-ratio: 16/9;`                                   |
| ss          | Smooth scrolling                     | `scroll-behavior: smooth;`                              |
| rsb         | Resizable both                       | `resize: both;`                                         |
| rsn         | Not resizable                        | `resize: none;`                                         |
| ccnt        | Multi-column count                   | `column-count: 2;`                                      |
| cgap        | Column gap                           | `column-gap: 20px;`                                     |
| wc          | Will change property                 | `will-change: transform;`                               |
| cnt         | Content property (pseudo-elements)   | `content: "text";`                                      |

---

## Extended Snippets (100 Additional Utilities)

| Prefix      | Description                          | Example Output/Usage                                    |
|-------------|--------------------------------------|---------------------------------------------------------|
| pt          | Padding top                          | `padding-top: 10px;`                                    |
| pr          | Padding right                        | `padding-right: 10px;`                                  |
| pb          | Padding bottom                       | `padding-bottom: 10px;`                                 |
| pl          | Padding left                         | `padding-left: 10px;`                                   |
| mt          | Margin top                           | `margin-top: 10px;`                                     |
| mr          | Margin right                         | `margin-right: 10px;`                                   |
| mb          | Margin bottom                        | `margin-bottom: 10px;`                                  |
| ml          | Margin left                          | `margin-left: 10px;`                                    |
| ma          | Margin auto (center block)           | `margin: auto;`                                         |
| w100        | Full width                           | `width: 100%;`                                          |
| h100        | Full height                          | `height: 100%;`                                         |
| wvw         | Viewport width                       | `width: 100vw;`                                         |
| hvh         | Viewport height                      | `height: 100vh;`                                        |
| minhvh      | Min viewport height                  | `min-height: 100vh;`                                    |
| db          | Display block                        | `display: block;`                                       |
| di          | Display inline                       | `display: inline;`                                      |
| dib         | Display inline-block                 | `display: inline-block;`                                |
| dn          | Display none                         | `display: none;`                                        |
| vh          | Visibility hidden                    | `visibility: hidden;`                                   |
| vv          | Visibility visible                   | `visibility: visible;`                                  |
| f1          | Flex grow 1                          | `flex: 1;`                                              |
| fg          | Flex grow                            | `flex-grow: 1;`                                         |
| fsh         | Flex shrink                          | `flex-shrink: 1;`                                       |
| fb          | Flex basis                           | `flex-basis: auto;`                                     |
| asc         | Align self center                    | `align-self: center;`                                   |
| ass         | Align self start                     | `align-self: flex-start;`                               |
| ase         | Align self end                       | `align-self: flex-end;`                                 |
| jsc         | Justify self center                  | `justify-self: center;`                                 |
| ord         | Flex/grid order                      | `order: 0;`                                             |
| gt          | Grid template rows/cols              | `grid-template: repeat(3, 1fr) / repeat(3, 1fr);`       |
| gaf         | Grid auto flow                       | `grid-auto-flow: row;`                                  |
| gar         | Grid auto rows                       | `grid-auto-rows: minmax(100px, auto);`                  |
| gac         | Grid auto columns                    | `grid-auto-columns: minmax(100px, auto);`               |
| pic         | Place items center                   | `place-items: center;`                                  |
| pcc         | Place content center                 | `place-content: center;`                                |
| bt          | Border top                           | `border-top: 1px solid #000;`                           |
| brr         | Border right                         | `border-right: 1px solid #000;`                         |
| bb          | Border bottom                        | `border-bottom: 1px solid #000;`                        |
| bl          | Border left                          | `border-left: 1px solid #000;`                          |
| bc          | Border color                         | `border-color: #000;`                                   |
| bw          | Border width                         | `border-width: 1px;`                                    |
| bs          | Border style                         | `border-style: solid;`                                  |
| ol          | Outline                              | `outline: 1px solid #000;`                              |
| olo         | Outline offset                       | `outline-offset: 2px;`                                  |
| bsbb        | Box sizing border box                | `box-sizing: border-box;`                               |
| bsbc        | Box sizing content box               | `box-sizing: content-box;`                              |
| ofh         | Overflow hidden                      | `overflow: hidden;`                                     |
| ofs         | Overflow scroll                      | `overflow: scroll;`                                     |
| ofv         | Overflow visible                     | `overflow: visible;`                                    |
| to          | Text overflow                        | `text-overflow: ellipsis;`                              |
| wsn         | White space nowrap                   | `white-space: nowrap;`                                  |
| wsp         | White space pre                      | `white-space: pre;`                                     |
| wspw        | White space pre-wrap                 | `white-space: pre-wrap;`                                |
| wb          | Word break                           | `word-break: break-word;`                               |
| ww          | Word wrap                            | `word-wrap: break-word;`                                |
| fsi         | Font style italic                    | `font-style: italic;`                                   |
| fsn         | Font style normal                    | `font-style: normal;`                                   |
| fv          | Font variant                         | `font-variant: small-caps;`                             |
| tdu         | Text decoration underline            | `text-decoration: underline;`                           |
| tdl         | Text decoration line-through         | `text-decoration: line-through;`                        |
| va          | Vertical align                       | `vertical-align: middle;`                               |
| vam         | Vertical align middle                | `vertical-align: middle;`                               |
| vat         | Vertical align top                   | `vertical-align: top;`                                  |
| vab         | Vertical align bottom                | `vertical-align: bottom;`                               |
| cur         | Cursor                               | `cursor: pointer;`                                      |
| cg          | Cursor grab                          | `cursor: grab;`                                         |
| cna         | Cursor not allowed                   | `cursor: not-allowed;`                                  |
| pea         | Pointer events auto                  | `pointer-events: auto;`                                 |
| bgd         | Background shorthand                 | `background: #fff;`                                     |
| bgcl        | Background clip                      | `background-clip: padding-box;`                         |
| bgo         | Background origin                    | `background-origin: padding-box;`                       |
| bga         | Background attachment                | `background-attachment: fixed;`                         |
| bgbm        | Background blend mode                | `background-blend-mode: multiply;`                      |
| lg          | Linear gradient                      | `background: linear-gradient(to right, #fff, #000);`    |
| rg          | Radial gradient                      | `background: radial-gradient(circle, #fff, #000);`      |
| clp         | Clip path                            | `clip-path: circle(50%);`                               |
| msk         | Mask                                 | `mask: url('mask.svg');`                                |
| tro         | Transform origin                     | `transform-origin: center center;`                      |
| trsk        | Transform skew                       | `transform: skew(10deg, 10deg);`                        |
| bfv         | Backface visibility                  | `backface-visibility: hidden;`                          |
| prsp        | Perspective                          | `perspective: 1000px;`                                  |
| anim        | Animation                            | `animation: name 1s ease infinite;`                     |
| animn       | Animation name                       | `animation-name: name;`                                 |
| animd       | Animation duration                   | `animation-duration: 1s;`                               |
| animdl      | Animation delay                      | `animation-delay: 0s;`                                  |
| animi       | Animation iteration count            | `animation-iteration-count: infinite;`                  |
| animdr      | Animation direction                  | `animation-direction: alternate;`                       |
| animf       | Animation fill mode                  | `animation-fill-mode: forwards;`                        |
| animp       | Animation play state                 | `animation-play-state: paused;`                         |
| kf          | Keyframes animation                  | `@keyframes name { 0% {...} 100% {...} }`               |
| trnp        | Transition property                  | `transition-property: all;`                             |
| trnd        | Transition duration                  | `transition-duration: 0.3s;`                            |
| trndl       | Transition delay                     | `transition-delay: 0s;`                                 |
| trnt        | Transition timing function           | `transition-timing-function: ease;`                     |
| flt         | Filter                               | `filter: blur(4px);`                                    |
| fco         | Filter contrast                      | `filter: contrast(1.2);`                                |
| fsa         | Filter saturate                      | `filter: saturate(1.5);`                                |
| fhr         | Filter hue rotate                    | `filter: hue-rotate(90deg);`                            |
| fin         | Filter invert                        | `filter: invert(100%);`                                 |
| fse         | Filter sepia                         | `filter: sepia(100%);`                                  |
| fds         | Filter drop shadow                   | `filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));`       |
| bdf         | Backdrop filter                      | `backdrop-filter: blur(10px);`                          |
| mbm         | Mix blend mode                       | `mix-blend-mode: multiply;`                             |
| iso         | Isolation                            | `isolation: isolate;`                                   |
