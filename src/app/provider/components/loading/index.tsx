import React from 'react'

interface Props {
  title?: string,
  description?: string
  style?: React.CSSProperties
}

const LoadingState = ({ title, description, style }: Props) => {
  return (
    <div style={{
      flex: 1,
      margin: 'auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      rowGap: 8,
      paddingInline: '8%',
      textAlign: 'center',
      ...(style || {})
    }}>
      <h6>{title || 'Loading the data...'}</h6>
      <p>{description || 'Please wait while we fetch the data, they\'ll be here shortly.'}</p>
    </div>
  )
}

export default LoadingState