import React from 'react'
import PropTypes from 'prop-types';

const Description = ({ className, description }) => {
    return (
        <p className={className}>{description}</p>
    )
}

Description.prototype = {
    className: PropTypes.string,
    description: PropTypes.string,
};

Description.defaultProps = {
    className: '',
    description: '',
};

export default Description;