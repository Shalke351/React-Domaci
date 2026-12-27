import { useParams } from "react-router-dom";
import VIDEOS from "./../videos.json";

const Video = () => {
  const { id } = useParams();

  let videoFound = null;

  VIDEOS.forEach((video) => {
    if (video.id == id) {
      // console.log("VIDEO FOUND");
      videoFound = video;
    }
  });

  // console.log(id);
  console.log(videoFound);

  if (videoFound === null) {
    return <h1>Video does not exist</h1>;
  }

  return (
    <>
      <h2>{videoFound.title}</h2>
      <p>{videoFound.url}</p>
    </>
  );
};

export default Video;
