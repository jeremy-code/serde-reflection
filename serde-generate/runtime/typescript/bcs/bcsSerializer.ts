/**
 * Copyright (c) Facebook, Inc. and its affiliates
 * SPDX-License-Identifier: MIT OR Apache-2.0
 */

import { BinarySerializer } from "../serde/binarySerializer.ts";

export class BcsSerializer extends BinarySerializer {
  public static readonly MAX_CONTAINER_DEPTH: number = 500;
  public static readonly MAX_LENGTH: number = 0x7fffffff; // 2 ** 31 - 1

  public serializeU32AsUleb128(value: number): void {
    const valueArray = [];
    while (value >>> 7 != 0) {
      valueArray.push((value & 0x7f) | 0x80);
      value = value >>> 7;
    }
    valueArray.push(value);
    this.serialize(new Uint8Array(valueArray));
  }

  serializeLen(value: number): void {
    if (value < 0 || value > BcsSerializer.MAX_LENGTH) {
      throw new Error("Length is too large");
    }
    this.serializeU32AsUleb128(value);
  }

  public serializeVariantIndex(value: number): void {
    this.serializeU32AsUleb128(value);
  }

  public sortMapEntries(_offsets: number[]) {
    // TODO(#58)
  }
}
