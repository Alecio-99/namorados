function Link () {
    const youtubeLink = 'https://www.youtube.com/shorts/cUE13dIE5Xs';
    return (

        <div className="video-link-wrapper">
        <a className="video-link" href={youtubeLink} target="_blank" rel="noopener noreferrer">
        Assistir no YouTube
      </a>
    </div>
  );
}

export default Link;
       
