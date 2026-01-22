import Body from "@/components/body";

export const metadata = {
  title: "Home",
};

export default function Page() {
  return (
    <Body
      imgurl="/image/1.jpg"
      altTxt="home"
      content="首页"
    />
  );
}