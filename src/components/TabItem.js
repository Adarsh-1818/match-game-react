const TabItem = ({tabDetails, isActive, onClickTab}) => {
  const {tabId, displayText} = tabDetails

  return (
    <li>
      <button
        type="button"
        className={isActive ? 'active-tab' : ''}
        onClick={() => onClickTab(tabId)}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
