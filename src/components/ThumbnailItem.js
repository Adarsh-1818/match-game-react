const ThumbnailItem = ({imageDetails, onClickThumbnail}) => {
  const {thumbnailUrl, imageUrl} = imageDetails
  return (
    <li>
      <button type="button" onClick={() => onClickThumbnail(imageUrl)}>
        <img src={thumbnailUrl} alt="thumbnail" />
      </button>
    </li>
  )
}

export default ThumbnailItem
