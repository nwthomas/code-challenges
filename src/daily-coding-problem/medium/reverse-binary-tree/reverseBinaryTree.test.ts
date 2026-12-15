import { describe, test, expect, beforeEach } from "bun:test";

import { ReverseBinaryTreeHelper as RBT, Node } from "./reverseBinaryTree.ts";
import jsonTree from "./data.json" with { type: "json" };
import reversedJsonTree from "./reversedData.json" with { type: "json" };

const utils = {
    numArray: [4, 6, 2, 7, 8, 3, 1, 34, 12, 78, 69, 100],
    createBST: function createBST() {
        const head = new Node(5);
        utils.numArray.forEach((num) => head.addValue(num));
        return head;
    },
    numericSort: function numericSort(arr: number[]) {
        return arr.sort((a, b) => a - b);
    },
};

describe("reverseBinaryTree", () => {
    let head: Node;
    let rbt: RBT;

    beforeEach(() => {
        head = utils.createBST();
        rbt = new RBT(head);
    });

    describe("Node", () => {
        describe("instantiates", () => {
            test("instantiates a new Node class", () => {
                const node = new Node();
                expect(node instanceof Node).toBeTruthy();
            });

            test("instantiates with a null default value if none is passed in as an argument", () => {
                const node = new Node();
                expect(node._value).toBeNull();
            });

            test("instantiates with a value if one is passed in as an argument", () => {
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                const node = new Node("test");
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                expect(node._value).toBe("test");
            });
        });

        describe("getTree()", () => {
            test("returns a small Binary Search Tree in stringified form", () => {
                const headNode = new Node(10);
                headNode.addValue(5);
                headNode.addValue(21);
                const result = headNode.getTree();
                expect(result).toBe(
                    JSON.stringify({
                        _value: 10,
                        _left: { _value: 5, _left: null, _right: null },
                        _right: {
                            _value: 21,
                            _left: null,
                            _right: null,
                        },
                    }),
                );
            });

            test("returns a large Binary Search Tree in stringified form", () => {
                expect(head.getTree()).toBe(jsonTree);
            });
        });

        describe("getValue()", () => {
            test("returns the Node's value when the getValue() method is invoked", () => {
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                const node = new Node("test");
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                expect(node.getValue()).toBe("test");
            });

            test("returns null when no value has been passed into the constructor function", () => {
                const node = new Node();
                expect(node.getValue()).toBeNull();
            });
        });

        describe("getAllValues()", () => {
            test("gets all the values from a Binary Search Tree", () => {
                const values = head.getAllValues();
                expect(utils.numericSort(values!)).toEqual(
                    utils.numericSort([...utils.numArray, 5]),
                );
            });

            test("returns empty array if no values have been added to BST yet", () => {
                const headNode = new Node();
                const result = headNode.getAllValues();
                expect(result).toEqual([]);
            });

            test("returns null if a non-Node is passed as second argument", () => {
                const headNode = new Node(1);
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                expect(headNode.getAllValues("test1", "test2")).toBeNull();
            });
        });

        describe("findValue()", () => {
            test("returns true if a value is present in the Binary Search Tree", () => {
                const isTwoPresent = head.findValue(2);
                const isFivePresent = head.findValue(5);
                expect(isTwoPresent).toBeTruthy();
                expect(isFivePresent).toBeTruthy();
            });

            test("returns false if a value is not present in the Binary Search Tree", () => {
                const isTwentyPresent = head.findValue(20);
                expect(isTwentyPresent).toBeFalsy();
            });

            test("returns null if the value passed into the findValue method is not an instance of Node", () => {
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                const headNode = new Node("test");
                // these two lines run as truthy but fail the if statement in findValue() since they !== new Node()
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                headNode._left = ["test"];
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                headNode._right = { test: "test" };
                const result = headNode.findValue("this value cannot be found");
                expect(result).toBeNull();
            });

            test("returns null if the search value passed into findValue is undefined", () => {
                const result = head.findValue();
                expect(result).toBeNull();
            });
        });

        describe("addValue()", () => {
            test("adds a value to a Binary Search Tree", () => {
                const num = 61278396128736;
                head.addValue(num);
                const result = head.findValue(num);
                expect(result).toBeTruthy();
            });

            test("finds every value created in the utils.createBST helper function", () => {
                utils.numArray.forEach((num) => {
                    const result = head.findValue(num);
                    expect(result).toBeTruthy();
                });
            });

            test("returns null if the value passed in as the node is not an instance of Node", () => {
                // these two lines run as truthy but fail the if statement in findValue() since they !== new Node()
                const headNode = new Node(1);
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                headNode._left = { test: "test" };
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                headNode._right = ["test"];
                const result = headNode.addValue(58);
                expect(result).toBeNull();
            });

            test("returns null if the value to be added passed into the addValue function is undefined", () => {
                const result = head.addValue();
                expect(result).toBeNull();
            });
        });

        test("addValueReversed()", () => {
            const head = new Node(1);
            head.addValueReverse(-6);
            const result = head.getTree();
            expect(result).toBe(
                JSON.stringify({
                    _value: 1,
                    _left: null,
                    _right: { _value: -6, _left: null, _right: null },
                }),
            );
        });
    });

    describe("ReverseBinaryTree", () => {
        describe("instantiates", () => {
            test("instantiates a new ReverseBinaryTree class", () => {
                // @ts-expect-error Exercise legacy runtime behavior with an input outside the typed API.
                const headNode = new Node("test");
                const reverse = new RBT(headNode);
                expect(reverse instanceof RBT).toBeTruthy();
            });

            test("instantiates with a null default value if none is passed in as an argument", () => {
                const reverse = new RBT();
                expect(reverse._head).toBeNull();
            });
        });

        describe("reverse()", () => {
            test("reverses a small Binary Search Tree", () => {
                const headNode = new Node(5);
                headNode.addValue(1);
                headNode.addValue(7);
                const normalResult = headNode.getTree();
                expect(normalResult).toBe(
                    JSON.stringify({
                        _value: 5,
                        _left: { _value: 1, _left: null, _right: null },
                        _right: { _value: 7, _left: null, _right: null },
                    }),
                );
                const rbt = new RBT(headNode);
                rbt.reverse();
                const reversedResult = rbt.getReversedHead();
                expect(reversedResult).toBe(
                    JSON.stringify({
                        _value: 5,
                        _left: { _value: 7, _left: null, _right: null },
                        _right: { _value: 1, _left: null, _right: null },
                    }),
                );
            });

            test("reverses a large Binary Search Tree", () => {
                rbt.reverse();
                const result = rbt.getReversedHead();
                expect(result).toBe(reversedJsonTree);
            });
        });

        describe("getReverseHead()", () => {
            test("should return the head of the reversed Binary Search Tree", () => {
                const nodeHead = new Node(5);
                rbt._head = nodeHead;
                rbt.reverse();
                const result = rbt.getReversedHead();
                expect(result).toBe(
                    JSON.stringify({ _value: 5, _left: null, _right: null }),
                );
            });
        });
    });
});
