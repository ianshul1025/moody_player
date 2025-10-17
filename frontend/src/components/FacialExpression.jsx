import React, { useEffect, useRef } from "react";
import * as faceapi from "face-api.js";
import './facialExpression.css';
import axios from 'axios';

export default function FacialExpression ({setSongs}) {
  const videoRef = useRef();

  const loadModels = async () => {
    const MODEL_URL = "/models"; // relative path to public/models
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
  };

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => {
        console.error("Error accessing webcam: ", err);
      });
  };

  async function detectMood() {
    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (!detections || detections.length === 0) {
      console.log("No faces detected");
      return;
    }

    let mostProbableExpression = 0;
    let _expression = " ";

    for (const [expression, probability] of Object.entries(
      detections[0].expressions
    )) {
      if (probability > mostProbableExpression) {
        mostProbableExpression = probability;
        _expression = expression;
      }
    }

    axios.get(`http://localhost:3000/songs?mood=${_expression}`)
    .then(response=>{
      console.log(response.data);
      setSongs(response.data.songs);
    })
  }

  useEffect(() => {
    loadModels().then(startVideo);

  }, []);

  return (
    <div className="mood-element">
      <video
        ref={videoRef}
        autoPlay
        muted
        className="user-video-feed"
      />

      <button onClick={detectMood}>Detect Mood</button>
    </div>
  );
};

//export default FacialExpression;
