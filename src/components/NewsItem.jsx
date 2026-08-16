import React from "react";

const NewsItem = (props) => {
 
    let { title, description, imageUrl, newsUrl, author, date,source } = props;
    return (
      <div className="container my-3">
        <div className="card">
          <img
            src={
              !imageUrl
                ? "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=500"
                : imageUrl
            }
            className="card-img-top"
            alt="news"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=500";
            }}
          />
          <div className="card-body">
            <h5 className="card-title">
              {title}
            
            </h5>
            <p className="card-text">{description}</p>
            <p className="card-text">
              <small className="text-muted">
                By {!author ? "unknown" : author} on{" "}
                {new Date(date).toGMTString()}
              </small>
            </p>
            <a href={newsUrl} target="_blank" className="btn btn-sm btn-dark">
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  
}
export default NewsItem;