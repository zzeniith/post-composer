import { useState } from "react";
import "./App.css";

const rules = {
  Twitter: {
    icon: "🐦",
    limit: 280,
    hashtags: 10,
  },
  Facebook: {
    icon: "📘",
    limit: 63206,
    hashtags: 50,
  },
  Instagram: {
    icon: "📷",
    limit: 2200,
    hashtags: 30,
  },
  LinkedIn: {
    icon: "💼",
    limit: 3000,
    hashtags: 5,
  },
};

export default function App() {
  const [post, setPost] = useState("");
  const [selected, setSelected] = useState([]);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [publishInfo, setPublishInfo] = useState(null);

  const hashtagCount = (post.match(/#/g) || []).length;

  const togglePlatform = (platform) => {
    if (selected.includes(platform)) {
      setSelected(selected.filter((p) => p !== platform));
    } else {
      setSelected([...selected, platform]);
    }
  };

  const handleFile = (e) => {
    const uploaded = e.target.files[0];

    if (!uploaded) return;

    setFile(uploaded);

    if (
      uploaded.type.startsWith("image") ||
      uploaded.type.startsWith("video")
    ) {
      setPreview(URL.createObjectURL(uploaded));
    }
  };

  const hasError = selected.some((platform) => {
    const rule = rules[platform];

    return (
      post.length > rule.limit ||
      hashtagCount > rule.hashtags
    );
  });

  const publishPost = () => {
    const now = new Date();

    setPublishInfo({
      platforms: [...selected],
      characters: post.length,
      hashtags: hashtagCount,
      media: file ? file.name : "No Media Attached",
      publishedAt: now.toLocaleString(),
      content: post,
    });

    // Clear the form
    setPost("");
    setSelected([]);
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="container">

      <div className="header">
        <h1>📢 Dynamic Post Composer</h1>
        <p>Create one post for multiple social media platforms</p>
      </div>

      <div className="platforms">
        {Object.keys(rules).map((platform) => (
          <label
            key={platform}
            className={
              selected.includes(platform)
                ? "platform active"
                : "platform"
            }
          >
            <input
              type="checkbox"
              checked={selected.includes(platform)}
              onChange={() => togglePlatform(platform)}
            />

            {rules[platform].icon} {platform}
          </label>
        ))}
      </div>

      <textarea
        placeholder="What's on your mind?"
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <div className="summary">
        <span>
          📝 Characters : {post.length}
        </span>

        <span>
          #️⃣ Hashtags : {hashtagCount}
        </span>
      </div>

      <div className="upload">
        <h3>📁 Attach Media</h3>

        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFile}
        />

        {preview && (
          <div className="preview">

            {file.type.startsWith("image") ? (
              <img
                src={preview}
                alt="preview"
              />
            ) : (
              <video controls>
                <source src={preview} />
              </video>
            )}

            <p>{file.name}</p>

          </div>
        )}
      </div>

      <div className="cards">
        {selected.length === 0 ? (
          <h3>Select at least one platform.</h3>
        ) : (
          selected.map((platform) => {
            const rule = rules[platform];

            const remain = rule.limit - post.length;

            const percent = Math.min(
              (post.length / rule.limit) * 100,
              100
            );

            return (
              <div
                className="card"
                key={platform}
              >

                <h2>
                  {rule.icon} {platform}
                </h2>

                <div className="progress">

                  <div
                    className="fill"
                    style={{
                      width: `${percent}%`,
                    }}
                  ></div>

                </div>

                <p>

                  Character Count :

                  <strong>

                    {" "}
                    {post.length}/{rule.limit}

                  </strong>

                </p>
                                {remain >= 0 ? (
                  <p className="success">
                    ✅ {remain} characters remaining
                  </p>
                ) : (
                  <p className="error">
                    ❌ Exceeded by {-remain} characters
                  </p>
                )}

                {hashtagCount <= rule.hashtags ? (
                  <p className="success">
                    ✅ Hashtags : {hashtagCount}/{rule.hashtags}
                  </p>
                ) : (
                  <p className="warning">
                    ⚠ Too many hashtags ({hashtagCount}/{rule.hashtags})
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>

      <button
        className="publishBtn"
        disabled={selected.length === 0 || hasError}
        onClick={publishPost}
      >
        🚀 Publish Post
      </button>

      {publishInfo && (
        <div className="publishCard">

          <h2>✅ Post Published Successfully</h2>

          <p>
            <strong>Platforms:</strong>{" "}
            {publishInfo.platforms.join(", ")}
          </p>

          <p>
            <strong>Characters:</strong>{" "}
            {publishInfo.characters}
          </p>

          <p>
            <strong>Hashtags:</strong>{" "}
            {publishInfo.hashtags}
          </p>

          <p>
            <strong>Media:</strong>{" "}
            {publishInfo.media}
          </p>

          <p>
            <strong>Published At:</strong>{" "}
            {publishInfo.publishedAt}
          </p>

          <hr />

          <h3>Published Content</h3>

          <div
            style={{
              background: "#fff",
              padding: "15px",
              borderRadius: "10px",
              marginTop: "10px",
              whiteSpace: "pre-wrap",
              border: "1px solid #ddd",
            }}
          >
            {publishInfo.content}
          </div>

        </div>
      )}

    </div>
  );
}