# 効果音の置き場

`<名前>.mp3`（モノラル・44.1kHz・96kbps）。ない名前は仮の合成音が鳴る。名前と場面は docs/仕様決定メモ.md の決定87・88、または src/sound.js の `SE`。

## 出どころ（2026-11-29、決定88）
Lumina SFX v1.5（https://github.com/LuminaBench/lumina-sfx）で書き出し、ffmpeg で音量をそろえた（ボタン類 −26 LUFS、駒の音 −22、ほか −19）。
音のライセンスは Lumina Open Game Audio License 1.0：ゲームに入れて公開・販売してよく、クレジットは不要。音をまとめて素材集として配るのは不可。

| 名前 | Lumina の音（調整） |
|---|---|
| tap | settings-toggle-engage-brass |
| back | settings-back-suede-release |
| pick | checkbox-sets-with-a-spring |
| move | inventory-magnet-seat |
| place | ceramic-mug-set-down（pitchShift +9、speed 1.6） |
| capture | journal-objective-stamped-complete |
| promote | crystal-pickup-tick |
| flip | card-discard-closes-a-turn |
| dice | coin-counter-coin-index を4つ重ねる（0・0.09・0.2・0.34秒、高さを少しずつ変える） |
| check | clean-title-reveal-with-soft-hit |
| start | quest-accepted-chime |
| win | quest-completed-chime |
| lose | mana-depleted-note |
| draw | checkpoint-save-cue（pitchShift −3） |
| achieve | coin-pickup-chime |
| unlock | （なし。BGM と一緒に Suno で作る予定。それまでは仮の合成音） |
