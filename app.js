//    const heading = document.createElement("h1");
//         heading.innerHTML = "It gets appended unlike react and re rendering of this one only happened on refresh";
//         const root = document.getElementById("root");
//         root.appendChild(heading);


/**
  * const jsObject = React.createElement("h1",{},"Hello World using React");   //returns a react element which is JS object but not a h1 html element
        // arg1: element
        //arg2: {} -> to define the attributes to element like id, class or any custom one comma separated
        //{id: "heading", xyz:"abc",}
  *      const root = ReactDOM.createRoot(document.getElementById("root"));
  *     root.render(jsObject);
   * */



//Nested React elements 
/**
 * <div id="parent">
 *      <div id="child">
 *          <h1>I'm h1</h1>
 *          <h2> I'm h2</h2>
 *      </div>
 *      <div id="child2">
 *          <h1>I'm h1 from child2</h1>
 *          <h2> I'm h2 from child2</h2>
 *      </div>
 * </div>
 * 
 * 
 * 
 */

const parentObj = React.createElement(
    "div",
    {id:"parent"},
       [
            React.createElement(
                "div",
                {id:"child"},
                [ 
                        React.createElement(
                            "h1",
                            {},
                            "I'm h1"
                        ),
                        React.createElement(
                            "h2",
                            {},
                            "I'm h2"
                        ),
                ]
            ),
            React.createElement(
                "div",
                {id:"child2"},
                [ 
                        React.createElement(
                            "h1",
                            {},
                            "I'm h1 from child2"
                        ),
                        React.createElement(
                            "h2",
                            {},
                            "I'm h2 from child2"
                        ),
                ]
            )
       ]
);
  const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(parentObj);



