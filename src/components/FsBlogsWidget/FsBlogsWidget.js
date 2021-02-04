import React from "react";

import WidgetContainer from "../WidgetContainer/WidgetContainer";
import "./FsBlogsWidget.css";

const FsBlogsWidget = ({ blogsArr }) => (
    <WidgetContainer stylesClass="fs-blog-container">
        <div className="fs-blog-container__head-content">
            <h2>Blogs and Related reading</h2>
        </div>
        <div className="fs-blog-container__card-container">
            {blogsArr.map(blog => {
                const {
                    blogLink,
                    blogDate,
                    blogTitle,
                    blogContent,
                    blogPublisher,
                } = blog;
                return (
                    <div className="fs-blog-container__card-container__card">
                        <a href={blogLink} target="_blank">
                            <p>{blogDate}</p>
                            <h2 className="fs-blog-container__card-container__card__title">
                                {blogTitle}
                            </h2>
                            <p className="fs-blog-container__card-container__card__subtext ">
                                {blogContent}
                            </p>
                            <div className="fs-blog-container__card-container__card__el-wrapper">
                                <div className="fs-blog-container__card-container__card__el-wrapper__pobike-el">
                                    <div>
                                        <span>{blogPublisher}</span>
                                    </div>
                                    <div>
                                        <span className="arrow-el">
                                            &#8594;
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                );
            })}
        </div>
    </WidgetContainer>
);

export default FsBlogsWidget;
