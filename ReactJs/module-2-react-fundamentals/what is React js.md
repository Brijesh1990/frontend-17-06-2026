# what is React js ? 
1. react js is a library of javascript 
2. react js is develop and manage by facebook engineer
3. react js is used to create a website or web apps GUI
4. react js is used to create a responsive web apps or website GUI using its framework ex. bootstrap | sass | tailwindcss | mui etc
5. react js is used to call API in web apps 
6. react js is used to provides effects animation etc using its library
7. react js is used to load 10x fast content on broswers
8. react js is an library of javascript 
9. react js used javascript | adv javascript concepts o create web apps 
10. react js used to access html content using **jsx** JavaScript Syntax Extension
11. react js used re-usable components 
12. react js used to create a web apps using components and components is a small peace of file saved as .js or .jsx
13. react js provides seo friendly web apps 
14. react js create a props or state bases applications 
15. react js used to access html using **jsx** javascript xml or JavaScript Syntax Extension
16. react js used to access multiple html elements using **Fragments**
17. react js used to call html elements in jsx using virtualDOM using document.getElementById("")  

# advantage of React js 

1. Reusable components
2. Efficient Rendering with Virtual DOM
3. SEO-Friendly
4. Fast Rendering
5. Cross-Platform Mobile Development with React Native
6. Redux for State Management
7. JSX - JavaScript Syntax Extension
8. Flexibility and Performance Optimization
9. Strong Community Support

# architectures of React js life cycle 

1. initialization 
2. mounting 
3. updating 
4. unmounting 

# React js life cycle 

![alt text](image.png)

# difference b/w DOM and virtual DOM

1. **What is DOM ?**

- DOM stands for Document Object Model.

- It is the browser's actual representation of an HTML document.

- Every HTML element becomes a node in a tree structure.

- When we modify the DOM, the browser updates the actual page.

- Frequent DOM updates can be expensive because they may trigger layout and rendering work

**examples**
```
document.getElementById("title").innerText = "Hello World";
```

2. **What is Virtual DOM ?**

- Virtual DOM is a lightweight, in-memory representation of the real DOM.

- It is commonly used by React.

- When data changes, React creates a new Virtual DOM representation.

- React compares the new Virtual DOM with the previous one (Diffing).

- It then updates only the necessary parts of the real DOM (Reconciliation).
- It is more efficient and faster than DOM

**examples**

```
function App() {
const [name, setName] = React.useState("John");

return (
<div>
<h1>{name}</h1>
<button onClick={() => setName("Alex")}>
Change Name
</button>
</div>
);
}
```

# installation of React js ? 
1. create app via **npx create-react-app appname**
**steps:**

1. download and install node js 
```
https://nodejs.org/en/download 
```
2. check a node js is install or not 

```

E:\frontend-17-06-2026\ReactJs\module-2-react-fundamentals>node -v
v26.15.0
``` 

3. check a NPM or NPX is install or 

  **NPM**:
  - NPM stands for node package manager 
  - NPM is already install if node js installed 
  - NPM -v 
  - NPM is an dependency manager that can be used to install any external packages or library in react js  
  - npm install bootstrap 

```
E:\frontend-17-06-2026\ReactJs\module-2-react-fundamentals>npm -v
11.18.0

``` 
  **NPX**:
  - NPX stands for node package extension 
  - NPX is already install if node js installed 
  - NPX -v 
  - NPX is an executables file its already install executables files of react js   
  
```
E:\frontend-17-06-2026\ReactJs\module-2-react-fundamentals>npx -v
11.18.0

```

# command to create our first app in react js via create-react-app appname

**cmd**  

1. npx create-react-app appname
2. cd appname
3. npm start
4. start app on localhost:3000

```
  Local:            http://localhost:3000
  On Your Network:  http://192.168.29.250:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled successfully

```

5. load on browsers 

![alt text](image-1.png)


# command to create our first app in react js via vite app

1. This is a faster than create-react-app
2. Vite is a package of react js that can be fast create app in react 

**cmd**  

1. npm create vite@latest
2. Need to install the following packages:
create-vite@9.4.1
Ok to proceed? (y)
3. create-vite v9.4.1

|
*  Project name:
|  vite-project
|  flipkart-app



4. cd appname
5. npm run dev
6. 4. start app on localhost:5173

```
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help


```
7. VIEWS 

![alt text](image-2.png)