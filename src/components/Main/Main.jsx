import React, { useContext } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";
import { Tooltip } from "@mui/material";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input,
  } = useContext(Context);

  const submitPrompt = () => {
    if (!loading && input.trim()) onSent();
  };

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello, Dev</span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>List power words for my resume that show teamwork</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Give me ideas for what to do with what's in this image?</p>
                <img src={assets.gallery_icon} alt="" />
              </div>
              <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Plan a low-carb meal with what's available in my fridge</p>
                <img src={assets.message_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading ? (
                <div className="loader">
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.nativeEvent.isComposing && !event.repeat) {
                  submitPrompt();
                }
              }}
              value={input}
              type="text"
              placeholder="Enter a prompt here"
            />
            <div>
              <Tooltip title="Upload Image">
                <img src={assets.gallery_icon} alt="" />
              </Tooltip>
              <Tooltip title="Use Microphone">
                <img src={assets.mic_icon} alt="" />
              </Tooltip>

              {input.trim() && !loading ? (
                <button
                  type="button"
                  aria-label="Send prompt"
                  onClick={submitPrompt}
                  style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}
                >
                  <img src={assets.send_icon} alt="" />
                </button>
              ) : null}
            </div>
          </div>
          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so
            double-check its responses. Your privacy & Gemini Apps
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
