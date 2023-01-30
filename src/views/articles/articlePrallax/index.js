import React, { useState } from "react";

import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

import ParallaxBackground from "components/parallaxBackground/index";
import appRoutes from "constants/appRoutes";
import MediaPlayer from "src/components/mediaPlayer";

function ArticleParallax() {
  const [selectedVideoId, setSelectedVideoId] = useState();
  const [selectedAudioPath, setSelectedAudioPath] = useState();
  const resetSelectedMedia = () => {
    setSelectedVideoId();
    setSelectedAudioPath();
  };

  const data = useStaticQuery(graphql`
    query {
      desktopImage: file(relativePath: { eq: "parallaxImage.png" }, sourceInstanceName: { eq: "article-images" }) {
        childImageSharp {
          gatsbyImageData(placeholder: BLURRED, quality: 100)
        }
      }
    }
  `);
  const image = getImage(data.desktopImage);

  const parallaxBgImg = <GatsbyImage alt="" image={image} />;

  return (
    <>
      <ParallaxBackground
        btnText="CHECK OUT"
        btnUrl={appRoutes.CONVERSATIONS}
        heading="The Changing Landscape of Financial Services in India"
        image={parallaxBgImg}
        title="CONVERSATIONS"
        titleColor="#F8CD47"
        handleCtaClick={() => {
          setSelectedVideoId("CL7A36x0zL4");
        }}
      />
      <MediaPlayer
        resetSelectedMedia={resetSelectedMedia}
        selectedAudioPath={selectedAudioPath}
        selectedVideoId={selectedVideoId}
      />
    </>
  );
}

export default ArticleParallax;
