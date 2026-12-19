import "./style.css";

document.querySelector("#app").innerHTML = /* HTML */ `
  <div
    id="bodylayout"
    class="max-w-[1500px] my-0 mx-auto text-white">
    <div
      id="main-continer"
      class="flex max-md:block  min-h-dvh">
      <div
        id="instractions"
        class="bg-cyan-700   flex-1 p-5">
        
        <div class="flex flex-wrap  gap-5 justify-between ">
          <h1 class="text-2xl">Camel Box</h1>
          <span class="flex "
            ><button
              class="bg-yellow-500 w-8  hover:bg-cyan-800 cursor-pointer border-r-1 border-white rounded-l-md">
              <</button
            ><button
              class="bg-yellow-500  p-1 hover:bg-cyan-800 cursor-pointer">
              num out of num</button
            ><button
              class="bg-yellow-500 w-8 hover:bg-cyan-800 cursor-pointer border-l-1 border-white rounded-r-md">
              >
            </button></span
          >
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolores sit maxime omnis, consequatur, reprehenderit repellendus eaque laborum vitae autem temporibus sunt architecto ullam amet ducimus fugiat quas perspiciatis, consequuntur at.</p>
          <p>orem, ipsum dolor sit amet consectetur adipisicing elit. Dolores sit maxime omnis, consequatur,  </p>
          <p>lorem dwadawd awd aw daw daw. wdawd</p>
          
          
          </div id="userinput">
          <div class=" bg-gray-500   pl-5 rounded-2xl overflow-hidden">
          <div id="codeinterupter" class="relative">
          <button
              class="bg-yellow-500 py-1 px-8 hover:bg-cyan-800 rounded-md cursor-pointer  absolute bottom-3 right-3">
              Next
            </button>
          <div id="gridlayout" class="grid  grid-cols-[30px_1fr]">
          <div id="line-1">1</div>
          <div id="text-1" class="bg-gray-400 pl-2">text</div>
          <div id="line-2">2</div>
          <div id="text-2" class="bg-gray-400 pl-2">text</div>
          <div id="line-3">3</div>
          <div id="text-3" class="bg-gray-400 pl-2"> <input type="text" class="bg-gray-500 w-[98%] border-none focus:outline-0 hover:bg-gray-600"></div>
          <div id="line-4">4</div>
          <div id="text-4" class="bg-gray-400 pl-2">text</div>
          <div id="line-5">5</div>
          <div id="text-5" class="bg-gray-400 pl-2">text</div>
          <div id="line-6">6</div>
          <div id="text-6" class="bg-gray-400 pl-2">text</div>
          <div id="line-7">7</div>
          <div id="text-7" class="bg-gray-400 pl-2">text</div>
          <div id="line-8">8</div>
          <div id="text-8" class="bg-gray-400 pl-2">text</div>
          <div id="line-9">9</div>
          <div id="text-9" class="bg-gray-400 pl-2">text</div>
          
          </div>
          
          </div>
          
        </div>
        <div id="caption"
        class="flex flex-col  items-center mt-5">
        <span class="flex flex-row">This website oragain idea was taken form flexbox froggy <ul class="flex flex-row list-disc ml-8 gap-8"><li>1</li><li>2</li></ul></span>
        <span>Here is some useful resources</span>
        </div>
      </div>
      <div
        id="scenelayout"
        class="bg-cyan-700 flex-1 p-5 ">
        
        <div id="scene"
        class="bg-cyan-800  rounded-2xl p-5 w-[50dvw] h-[50dvw] min-w-[300px] min-h-[300px] max-w-[100dvh] max-h-[100dvh] sticky ">
         <div id='front' class='justify-center items-center absolute top-0 left-0 flex w-full h-full   z-20'>
          <div id='player' class='relative w-[30%] h-[30%] '><div class='bg-size-[90%_90%] bg-no-repeat relative bg-[url(src/imges/camel-red.png)]  h-full w-full bg-position-[center_center]'></div></div>
          <div id='player' class='relative w-[30%] h-[30%] '><div class='bg-size-[90%_90%] bg-no-repeat relative bg-[url(src/imges/camel-blue.png)]  h-full w-full bg-position-[center_center]'></div></div>

         <div id='player' class='relative w-[30%] h-[30%] '><div class='bg-size-[90%_90%] bg-no-repeat relative bg-[url(src/imges/camel-green.png)]  h-full w-full bg-position-[center_center]'></div></div>
         </div>
         <div id='back' class='items-center justify-center absolute top-0 left-0 flex w-full h-full '>
         
         <div id='goal' class='relative w-[30%] h-[30%]  '><div class=' bg-size-[90%_90%] bg-no-repeat relative bg-[url(src/imges/carpet-red.png)]  h-full w-full bg-position-[center_center]'></div></div>
        <div id='goal' class='relative w-[30%] h-[30%]  '><div class=' bg-size-[90%_90%] bg-no-repeat relative bg-[url(src/imges/carpet-blue.png)]  h-full w-full bg-position-[center_center]'></div></div>

         <div id='goal' class='relative w-[30%] h-[25%]  '><div class=' bg-size-[90%_90%] bg-no-repeat relative bg-[url(src/imges/carpet-green.png)]  h-full w-full bg-position-[center_center]'></div></div>

         </div>        
                
        </div>
          
      </div>
    </div>
  </div>
`;
