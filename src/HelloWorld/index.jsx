import HelloMoon from "../HelloMoon";
// tipe data props adalah objek
const HelloWorld = () => {
  return (
    <div className="text-[25px] bg-blue-500 m-10 p-10 font-serif">
      ini adalah komponen Hello World
      <HelloMoon/>
    </div>
  );
};
export default HelloWorld;